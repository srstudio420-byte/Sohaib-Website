"use client";

import { useEffect, useRef } from "react";
import { gsap } from "@/lib/gsap";
import { stats } from "@/data/personal";

/** Count-up statistics, animated when they enter the viewport. */
export default function Statistics() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const nums = el.querySelectorAll<HTMLElement>("[data-count]");
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const ctx = gsap.context(() => {
      nums.forEach((n) => {
        const end = Number(n.dataset.count);
        const obj = { v: 0 };
        n.textContent = "0";
        gsap.to(obj, {
          v: end,
          duration: 2.2,
          ease: "power3.out",
          scrollTrigger: { trigger: n, start: "top 85%", once: true },
          onUpdate: () => {
            n.textContent = Math.round(obj.v).toLocaleString("en-US");
          },
        });
      });
    }, el);
    return () => ctx.revert();
  }, []);

  return (
    <div ref={ref} className="grid divide-y divide-graphite border-y border-graphite md:grid-cols-3 md:divide-x md:divide-y-0">
      {stats.map((s) => (
        <div key={s.label} className="group relative px-2 py-12 md:px-10 md:py-16">
          <p className="display flex items-start text-[clamp(4.5rem,9vw,9rem)] leading-none">
            <span data-count={s.value}>{s.value.toLocaleString("en-US")}</span>
            <span className="text-outline">{s.suffix}</span>
          </p>
          <p className="mt-6 font-display text-sm uppercase tracking-[0.25em] text-white">{s.unit}</p>
          <p className="mt-2 text-[14px] text-mist">{s.label}</p>
        </div>
      ))}
    </div>
  );
}
