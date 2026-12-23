"use client";

import { useEffect, useRef } from "react";
import { gsap } from "@/lib/gsap";

/** Oversized footer name: letters rise in, then lift like a wave under the cursor. */
export default function FooterName({ name }: { name: string }) {
  const ref = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    const el = ref.current;
    const area = el?.closest("footer");
    if (!el || !area || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const letters = [...el.children] as HTMLElement[];
    const ctx = gsap.context(() => {
      gsap.from(letters, { yPercent: 90, stagger: 0.07, duration: 1.2, ease: "expo.out", scrollTrigger: { trigger: el, start: "top 98%" } });
    }, el);
    const lift = letters.map((l) => gsap.quickTo(l, "y", { duration: 0.6, ease: "power3.out" }));
    const move = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      const near = e.clientY > el.getBoundingClientRect().top - 40;
      letters.forEach((l, i) => {
        const r = l.getBoundingClientRect();
        const d = Math.abs(e.clientX - (r.left + r.width / 2)) / (window.innerWidth * 0.2);
        const p = near ? Math.max(0, 1 - d) : 0;
        lift[i](-p * p * r.height * 0.16);
        l.style.color = p > 0.6 ? "var(--color-bordo)" : "";
      });
    };
    const leave = () =>
      letters.forEach((l, i) => {
        lift[i](0);
        l.style.color = "";
      });
    area.addEventListener("pointermove", move);
    area.addEventListener("pointerleave", leave);
    return () => {
      area.removeEventListener("pointermove", move);
      area.removeEventListener("pointerleave", leave);
      gsap.killTweensOf(letters);
      ctx.revert();
    };
  }, []);

  return (
    <p
      ref={ref}
      aria-hidden
      className="pointer-events-none -mb-[0.2em] select-none whitespace-nowrap text-center font-semibold leading-[0.85] tracking-[-0.05em] text-cloud"
      style={{ fontSize: `min(${Math.min(24, 140 / name.length)}vw, 30rem)` }}
    >
      {name.split("").map((ch, i) => (
        <span key={i} className="inline-block transition-colors duration-500">
          {ch === " " ? "\u00A0" : ch}
        </span>
      ))}
    </p>
  );
}
