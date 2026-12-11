"use client";

import { useEffect, useRef } from "react";
import { gsap } from "@/lib/gsap";
import { personal } from "@/data/personal";

/** Oversized typographic composition: CREATIVITY. STORYTELLING. VISUAL IMPACT. */
export default function Statement() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>("[data-word]").forEach((w, i) => {
        gsap.fromTo(
          w,
          { opacity: 0.12, xPercent: i % 2 ? 8 : -8 },
          {
            opacity: 1,
            xPercent: 0,
            ease: "none",
            scrollTrigger: { trigger: w, start: "top 92%", end: "top 45%", scrub: 0.6 },
          },
        );
      });
    }, el);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={ref} aria-label="Creative statement" className="overflow-hidden py-24 md:py-36">
      <div className="container-x">
        {personal.hero.statement.map((word, i) => (
          <p
            key={word}
            data-word
            className={`display text-[clamp(3.2rem,13vw,13rem)] uppercase ${
              i === 1 ? "text-right text-outline" : i === 2 ? "text-center" : ""
            }`}
          >
            {word}
          </p>
        ))}
      </div>
    </section>
  );
}
