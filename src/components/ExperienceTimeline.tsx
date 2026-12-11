"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Plus } from "lucide-react";
import { experience } from "@/data/experience";
import { gsap } from "@/lib/gsap";
import { cn } from "@/lib/utils";

/** Vertical timeline with a scroll-drawn line and expandable details. */
export default function ExperienceTimeline({ defaultOpen = 0 }: { defaultOpen?: number | null }) {
  const ref = useRef<HTMLOListElement>(null);
  const line = useRef<HTMLSpanElement>(null);
  const [open, setOpen] = useState<number | null>(defaultOpen);

  useEffect(() => {
    if (!ref.current || !line.current) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      line.current.style.transform = "scaleY(1)";
      return;
    }
    const ctx = gsap.context(() => {
      gsap.fromTo(
        line.current,
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: "none",
          scrollTrigger: { trigger: ref.current, start: "top 70%", end: "bottom 60%", scrub: 0.5 },
        },
      );
      gsap.utils.toArray<HTMLElement>("[data-tl-item]").forEach((item) => {
        gsap.from(item, {
          opacity: 0,
          y: 40,
          duration: 1.1,
          ease: "expo.out",
          scrollTrigger: { trigger: item, start: "top 85%" },
        });
      });
    }, ref);
    return () => ctx.revert();
  }, []);

  return (
    <ol ref={ref} className="relative">
      <span className="absolute left-[7px] top-2 h-[calc(100%-1rem)] w-px bg-graphite md:left-[calc(25%+7px)]" aria-hidden />
      <span
        ref={line}
        className="absolute left-[7px] top-2 h-[calc(100%-1rem)] w-px origin-top bg-white md:left-[calc(25%+7px)]"
        aria-hidden
      />
      {experience.map((job, i) => {
        const isOpen = open === i;
        return (
          <li key={job.company + job.role} data-tl-item className="relative grid gap-3 pb-14 pl-10 md:grid-cols-4 md:gap-0 md:pl-0">
            <p className="font-display text-[12px] uppercase tracking-[0.2em] text-mist md:pr-10 md:pt-1 md:text-right">
              {job.period}
            </p>
            <span
              className={cn(
                "absolute left-0 top-1 h-[15px] w-[15px] rounded-full border bg-black transition-colors duration-500 md:left-[25%]",
                isOpen ? "border-white" : "border-graphite",
              )}
              aria-hidden
            >
              <span className={cn("absolute inset-[4px] rounded-full transition-colors", isOpen ? "bg-white" : "bg-transparent")} />
            </span>
            <div className="md:col-span-3 md:pl-14">
              <button
                type="button"
                onClick={() => setOpen(isOpen ? null : i)}
                aria-expanded={isOpen}
                aria-controls={`exp-${i}`}
                className="group flex w-full items-start justify-between gap-6 text-left"
              >
                <div>
                  <h3 className="display text-[clamp(1.6rem,3.4vw,2.75rem)] uppercase">{job.company}</h3>
                  <p className="mt-2 text-[15px] text-white/90">
                    {job.role}
                    <span className="text-ash"> · {job.descriptor}</span>
                  </p>
                </div>
                <span
                  className={cn(
                    "mt-2 grid h-10 w-10 shrink-0 place-items-center rounded-full border border-graphite transition-all duration-500 ease-expo group-hover:border-white",
                    isOpen && "rotate-45 border-white bg-white text-black",
                  )}
                >
                  <Plus className="h-4 w-4" />
                  <span className="sr-only">{isOpen ? "Hide" : "Show"} details</span>
                </span>
              </button>
              <AnimatePresence initial={false}>
                {isOpen && (
                  <motion.div
                    id={`exp-${i}`}
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                    className="overflow-hidden"
                  >
                    <ul className="grid gap-x-10 gap-y-3 pt-6 sm:grid-cols-2">
                      {job.points.map((pt) => (
                        <li key={pt} className="flex gap-3 text-[14px] leading-relaxed text-mist">
                          <span className="mt-[0.7em] h-px w-3 shrink-0 bg-ash" aria-hidden />
                          {pt}
                        </li>
                      ))}
                    </ul>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </li>
        );
      })}
    </ol>
  );
}
