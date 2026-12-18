"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Desktop-only dot cursor that grows into a soft grey circle over links. The native cursor stays visible for usability;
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
        className="pointer-events-none fixed left-0 top-0 z-[90] h-3 w-3 rounded-full bg-[#111] opacity-0 ring-1 ring-white/40 transition-[width,height,opacity,background-color] duration-300 ease-expo data-[hover=true]:h-20 data-[hover=true]:w-20 data-[hover=true]:bg-black/25 data-[hover=true]:ring-0"
      />
      <div
        ref={dot}
        aria-hidden
        className="hidden"
      />
    </>
  );
}
