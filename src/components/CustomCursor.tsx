"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Desktop-only follower ring. The native cursor stays visible for usability;
 * the ring grows over links and buttons. Disabled for touch and reduced motion.
 */
export default function CustomCursor() {
  const ring = useRef<HTMLDivElement>(null);
  const dot = useRef<HTMLDivElement>(null);
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    const fine = window.matchMedia("(pointer: fine)").matches;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    setEnabled(fine && !reduced);
  }, []);

  useEffect(() => {
    if (!enabled) return;
    let x = -100, y = -100, rx = -100, ry = -100, raf = 0, hover = false, visible = false;

    const move = (e: PointerEvent) => {
      x = e.clientX;
      y = e.clientY;
      if (!visible && ring.current && dot.current) {
        visible = true;
        ring.current.style.opacity = "1";
        dot.current.style.opacity = "1";
      }
      const t = e.target as HTMLElement | null;
      const h = !!t?.closest("a, button, [role='tab'], input, select, textarea, label");
      if (h !== hover && ring.current) {
        hover = h;
        ring.current.dataset.hover = String(h);
      }
    };
    const leave = () => {
      visible = false;
      if (ring.current && dot.current) {
        ring.current.style.opacity = "0";
        dot.current.style.opacity = "0";
      }
    };
    const loop = () => {
      rx += (x - rx) * 0.18;
      ry += (y - ry) * 0.18;
      if (ring.current) ring.current.style.transform = `translate3d(${rx}px, ${ry}px, 0) translate(-50%, -50%)`;
      if (dot.current) dot.current.style.transform = `translate3d(${x}px, ${y}px, 0) translate(-50%, -50%)`;
      raf = requestAnimationFrame(loop);
    };
    window.addEventListener("pointermove", move, { passive: true });
    document.addEventListener("pointerleave", leave);
    raf = requestAnimationFrame(loop);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", move);
      document.removeEventListener("pointerleave", leave);
    };
  }, [enabled]);

  if (!enabled) return null;
  return (
    <>
      <div
        ref={ring}
        aria-hidden
        data-hover="false"
        className="pointer-events-none fixed left-0 top-0 z-[90] h-9 w-9 rounded-full border border-white/50 opacity-0 mix-blend-difference transition-[width,height,background-color,opacity] duration-300 ease-expo data-[hover=true]:h-16 data-[hover=true]:w-16 data-[hover=true]:bg-white"
      />
      <div
        ref={dot}
        aria-hidden
        className="pointer-events-none fixed left-0 top-0 z-[91] h-1 w-1 rounded-full bg-white opacity-0 mix-blend-difference"
      />
    </>
  );
}
