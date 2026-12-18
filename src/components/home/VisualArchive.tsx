"use client";

import { useEffect, useRef } from "react";
import { gsap } from "@/lib/gsap";
import { visualArchive } from "@/data/personal";
import Media from "../ui/Media";

const ratios = ["4/5", "1/1", "4/5", "3/4", "1/1", "4/5", "9/16", "1/1"];

/** Three rows of work that slide in opposite directions as you scroll. */
export default function VisualArchive() {
  const root = useRef<HTMLElement>(null);
  const slots = Array.from({ length: Math.max(24, visualArchive.length) }, (_, i) => visualArchive[i] ?? "");
  const rows = [0, 1, 2].map((r) => slots.filter((_, i) => i % 3 === r));

  useEffect(() => {
    const el = root.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>("[data-row]").forEach((row, i) => {
        const dir = i % 2 ? 1 : -1;
        gsap.fromTo(
          row,
          { xPercent: dir > 0 ? -22 : 0 },
          { xPercent: dir > 0 ? 0 : -22, ease: "none", scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: 0.6 } },
        );
      });
    }, el);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={root} aria-label="Visual archive" className="overflow-hidden bg-cream py-16 md:py-24">
      <div className="space-y-4 md:space-y-6">
        {rows.map((row, r) => (
          <div key={r} data-row className="flex w-max gap-4 md:gap-6">
            {row.map((src, i) => (
              <div key={i} className="h-[200px] shrink-0 overflow-hidden rounded-[14px] md:h-[300px]" style={{ aspectRatio: ratios[(i + r * 3) % ratios.length] }}>
                <Media
                  src={src}
                  alt={`Archive work ${r * row.length + i + 1}`}
                  className="h-full w-full !bg-[#e6d8c7]"
                  showText={i % 3 === 1}
                  label="Archive image"
                  hint="visualArchive in personal.ts"
                  sizes="300px"
                />
              </div>
            ))}
          </div>
        ))}
      </div>
    </section>
  );
}
