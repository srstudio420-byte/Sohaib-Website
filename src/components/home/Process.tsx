"use client";

import { useEffect, useRef } from "react";
import { gsap } from "@/lib/gsap";
import { processSteps } from "@/data/personal";
import SectionHeading from "../SectionHeading";

export default function Process() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        "[data-progress]",
        { scaleX: 0, scaleY: 0 },
        {
          scaleX: 1,
          scaleY: 1,
          ease: "none",
          scrollTrigger: { trigger: el, start: "top 75%", end: "bottom 70%", scrub: 0.6 },
        },
      );
      gsap.from("[data-step]", {
        opacity: 0,
        y: 50,
        stagger: 0.12,
        duration: 1.2,
        ease: "expo.out",
        scrollTrigger: { trigger: el, start: "top 75%" },
      });
    }, el);
    return () => ctx.revert();
  }, []);

  return (
    <section className="py-28 md:py-40" aria-labelledby="process-title">
      <div className="container-x">
        <SectionHeading
          index="07"
          eyebrow="Creative Process"
          title={<span id="process-title">From Idea<br />to Impact.</span>}
          align="split"
          intro="A clear, repeatable process keeps every project focused, from the first conversation to final delivery."
        />
        <div ref={ref} className="relative">
          {/* progress rail: horizontal on desktop, vertical on mobile */}
          <span className="absolute left-0 top-0 hidden h-px w-full bg-graphite md:block" aria-hidden />
          <span data-progress className="absolute left-0 top-0 hidden h-px w-full origin-left bg-white md:block" aria-hidden />
          <span className="absolute left-0 top-0 h-full w-px bg-graphite md:hidden" aria-hidden />
          <span data-progress className="absolute left-0 top-0 h-full w-px origin-top bg-white md:hidden" aria-hidden />

          <ol className="grid gap-12 pl-8 md:grid-cols-4 md:gap-8 md:pl-0">
            {processSteps.map((p) => (
              <li key={p.step} data-step className="group relative md:pt-10">
                <span className="absolute -left-8 top-1 h-2 w-2 -translate-x-[3.5px] rounded-full bg-white md:left-0 md:top-0 md:-translate-y-[3.5px] md:translate-x-0" aria-hidden />
                <p className="display text-outline text-[clamp(4rem,7vw,7rem)] leading-none transition-colors duration-700 group-hover:text-white">
                  {p.step}
                </p>
                <h3 className="mt-6 font-display text-xl uppercase tracking-[0.15em]">{p.title}</h3>
                <p className="mt-3 max-w-xs text-[14px] leading-relaxed text-mist">{p.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
