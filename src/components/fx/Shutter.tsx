"use client";

import { useEffect, useRef } from "react";
import { usePathname, useRouter } from "next/navigation";
import { gsap } from "@/lib/gsap";

const BLADES = 8;
const TONES = ["#0f3d3a", "#0c3330", "#124642", "#0b302d"];

/** Draws a closed camera iris with a polygon hole of radius `r` at (cx, cy). */
function drawIris(c: HTMLCanvasElement, cx: number, cy: number, r: number, spin: number) {
  const ctx = c.getContext("2d");
  if (!ctx) return;
  const dpr = c.width / window.innerWidth;
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
  const far = (window.innerWidth + window.innerHeight) * 3;
  const step = (Math.PI * 2) / BLADES;
  // Hole corner i, and the far end of the blade edge that runs out from it.
  const corner = (i: number) => [cx + Math.cos(spin + i * step) * r, cy + Math.sin(spin + i * step) * r];
  const out = (i: number) => {
    const a = spin + (i - 0.5) * step + Math.PI / 2;
    const [x, y] = corner(i);
    return [x + Math.cos(a) * far, y + Math.sin(a) * far];
  };
  for (let i = 0; i < BLADES; i++) {
    const [ax, ay] = corner(i);
    const [bx, by] = out(i);
    const [dx, dy] = out(i + 1);
    const [ex, ey] = corner(i + 1);
    ctx.beginPath();
    ctx.moveTo(ax, ay);
    ctx.lineTo(bx, by);
    ctx.lineTo(dx, dy);
    ctx.lineTo(ex, ey);
    ctx.closePath();
    ctx.fillStyle = TONES[i % TONES.length];
    ctx.fill();
    // Same-colour stroke hides hairline gaps; the cream line is the blade edge.
    ctx.strokeStyle = TONES[i % TONES.length];
    ctx.lineWidth = 1.5;
    ctx.stroke();
  }
  ctx.strokeStyle = "rgba(245,218,191,0.28)";
  ctx.lineWidth = 1.25;
  for (let i = 0; i < BLADES; i++) {
    const [ax, ay] = corner(i);
    const [bx, by] = out(i);
    ctx.beginPath();
    ctx.moveTo(ax, ay);
    ctx.lineTo(bx, by);
    ctx.stroke();
  }
}

/**
 * SHUTTER — a camera iris over the whole site. It opens when the site loads,
 * and closes / re-opens from the click point when moving between pages.
 */
export default function Shutter() {
  const canvas = useRef<HTMLCanvasElement>(null);
  const cover = useRef<HTMLDivElement>(null);
  const router = useRouter();
  const pathname = usePathname();
  const iris = useRef({ r: 0, spin: 0, x: 0, y: 0 });
  const closed = useRef(true);
  const open = useRef(() => {});

  useEffect(() => {
    const c = canvas.current;
    if (!c) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      if (cover.current) cover.current.style.display = "none";
      return;
    }
    const s = iris.current;
    // Just big enough to clear the farthest corner from the iris centre.
    const full = () =>
      (Math.hypot(Math.max(s.x, window.innerWidth - s.x), Math.max(s.y, window.innerHeight - s.y)) / Math.cos(Math.PI / BLADES)) * 1.03;
    const size = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      c.width = Math.round(window.innerWidth * dpr);
      c.height = Math.round(window.innerHeight * dpr);
    };
    const draw = () => drawIris(c, s.x, s.y, s.r, s.spin);
    let failSafe = 0;
    let push = 0;

    open.current = () => {
      if (!closed.current) return;
      closed.current = false;
      window.clearTimeout(failSafe);
      gsap.killTweensOf(s);
      gsap.to(s, {
        r: full(),
        spin: "+=1.5",
        duration: 1.35,
        delay: 0.15,
        ease: "power2.inOut",
        onUpdate: draw,
        onComplete: () => {
          c.style.display = "none";
        },
      });
    };

    // First load: swap the static cover for the closed iris, then open it.
    s.x = window.innerWidth / 2;
    s.y = window.innerHeight / 2;
    size();
    draw();
    c.style.display = "block";
    if (cover.current) cover.current.style.display = "none";
    open.current();

    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const a = (e.target as HTMLElement | null)?.closest?.("a");
      if (!a || a.target || a.hasAttribute("download") || a.origin !== location.origin || a.pathname === location.pathname) return;
      e.preventDefault(); // next/link leaves a prevented click alone
      if (closed.current) return;
      closed.current = true;
      const href = a.pathname + a.search + a.hash;
      gsap.killTweensOf(s);
      if (e.clientX || e.clientY) {
        s.x = e.clientX;
        s.y = e.clientY;
      }
      s.r = full();
      size();
      c.style.display = "block";
      gsap.to(s, { r: 0, spin: "+=1.2", duration: 0.55, ease: "power2.inOut", onUpdate: draw });
      push = window.setTimeout(() => router.push(href), 580);
      failSafe = window.setTimeout(() => open.current(), 6000);
    };
    const onResize = () => {
      if (c.style.display === "none") return;
      size();
      draw();
    };
    window.addEventListener("click", onClick, true); // before React sees it
    window.addEventListener("resize", onResize);
    return () => {
      window.removeEventListener("click", onClick, true);
      window.removeEventListener("resize", onResize);
      window.clearTimeout(failSafe);
      window.clearTimeout(push);
      gsap.killTweensOf(s);
      s.r = 0;
      closed.current = true;
    };
  }, [router]);

  // The new page is in place: open the iris on it.
  const first = useRef(pathname);
  useEffect(() => {
    if (first.current === pathname) return;
    first.current = pathname;
    iris.current.x = window.innerWidth / 2;
    iris.current.y = window.innerHeight / 2;
    open.current();
  }, [pathname]);

  return (
    <>
      <div ref={cover} aria-hidden className="shutter-cover pointer-events-none fixed inset-0 z-[96] bg-black" />
      <canvas ref={canvas} aria-hidden className="pointer-events-none fixed inset-0 z-[96] hidden h-full w-full" />
    </>
  );
}
