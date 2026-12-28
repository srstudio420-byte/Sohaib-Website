"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Desktop-only dot cursor that grows into a soft grey circle over links. The native cursor stays visible for usability;
 * the ring grows over links and buttons. Disabled for touch and reduced motion.
 */
export default function CustomCursor() {
  const ring = useRef<HTMLDivElement>(null);
  const dot = useRef<HTMLDivElement>(null);
  const word = useRef<HTMLSpanElement>(null);
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    const fine = window.matchMedia("(pointer: fine)").matches;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    setEnabled(fine && !reduced);
  }, []);

  useEffect(() => {
    if (!enabled) return;
    let x = -100, y = -100, rx = -100, ry = -100, raf = 0, hover = false, visible = false, label = "", frame = 0;

    /** Match the ring and its word to whatever is under the pointer. */
    const read = (t: Element | null) => {
      const h = !!t?.closest("a, button, [role='tab'], input, select, textarea, label");
      if (h !== hover && ring.current) {
        hover = h;
        ring.current.dataset.hover = String(h);
      }
      // Elements can name their action: data-cursor="View"
      const l = t?.closest<HTMLElement>("[data-cursor]")?.dataset.cursor ?? "";
      if (l !== label && ring.current && word.current) {
        label = l;
        if (l) word.current.textContent = l;
        ring.current.dataset.label = String(!!l);
      }
    };
    const move = (e: PointerEvent) => {
      x = e.clientX;
      y = e.clientY;
      if (!visible && ring.current && dot.current) {
        visible = true;
        ring.current.style.opacity = "1";
        dot.current.style.opacity = "1";
      }
      read(e.target as Element | null);
    };
    const leave = () => {
      visible = false;
      if (ring.current && dot.current) {
        ring.current.style.opacity = "0";
        dot.current.style.opacity = "0";
      }
    };
    const loop = () => {
      // The page also moves under a still pointer (scrolling), so look again a few times a second.
      if (visible && ++frame % 8 === 0) read(document.elementFromPoint(x, y));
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
        data-label="false"
        className="pointer-events-none group/cur fixed left-0 top-0 z-[90] grid place-items-center h-3 w-3 rounded-full bg-[#111] opacity-0 ring-1 ring-white/40 transition-[width,height,opacity,background-color] duration-300 ease-expo data-[hover=true]:h-20 data-[hover=true]:w-20 data-[hover=true]:bg-black/25 data-[hover=true]:ring-0 data-[label=true]:h-[72px] data-[label=true]:w-[72px] data-[label=true]:bg-bordo data-[label=true]:ring-0"
      >
        <span ref={word} className="text-[14px] font-medium text-cream opacity-0 transition-opacity duration-200 group-data-[label=true]/cur:opacity-100" />
      </div>
      <div
        ref={dot}
        aria-hidden
        className="hidden"
      />
    </>
  );
}
