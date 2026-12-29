"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import { gsap } from "@/lib/gsap";
import { strengths } from "@/data/about";
import { tools, type Tool } from "@/data/tools";

/** Bordo band with the strengths running across, tilted for a bit of attitude. */
export function StrengthsBand() {
  const row = [...strengths, ...strengths];
  return (
    <section aria-label="Strengths" className="overflow-hidden bg-cream py-10">
      <div className="-mx-4 -rotate-2 bg-bordo py-5 shadow-[0_20px_40px_rgba(108,21,30,0.25)]">
        <div className="flex w-max animate-marquee gap-10 whitespace-nowrap [animation-duration:28s]">
          {[...row, ...row].map((s, i) => (
            <span key={i} className="flex items-center gap-10 text-[clamp(1.4rem,2.6vw,2.4rem)] font-semibold tracking-[-0.03em] text-cream">
              {s}
              <span className="text-cream/50" aria-hidden>
                ✦
              </span>
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}

function ToolTile({ t }: { t: Tool }) {
  return (
    <div className="flex w-[150px] shrink-0 flex-col items-center gap-3 md:w-[180px]">
      <div
        className="relative grid aspect-square w-full place-items-center overflow-hidden rounded-[22px] shadow-[0_16px_30px_rgba(15,61,58,0.15)]"
        style={{ background: t.bg, color: t.fg }}
      >
        {t.icon ? (
          <Image src={t.icon} alt="" fill sizes="180px" className="object-contain p-6" />
        ) : (
          <span className="text-[3.4rem] font-bold tracking-[-0.04em] md:text-[4.2rem]">{t.mark}</span>
        )}
      </div>
      <span className="text-[14px] font-medium text-black">{t.name}</span>
    </div>
  );
}

/** "Learned by doing" heading with a hand-drawn circle, then two rows of tools drifting in opposite directions. */
export function ToolMarquee() {
  const root = useRef<HTMLElement>(null);
  const list = Object.values(tools) as Tool[];
  const half = Math.ceil(list.length / 2);
  const rows = [list.slice(0, half), list.slice(half)];

  useEffect(() => {
    const el = root.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const ctx = gsap.context(() => {
      const path = el.querySelector<SVGPathElement>("[data-circle]");
      if (path) {
        const len = path.getTotalLength();
        gsap.fromTo(path, { strokeDasharray: len, strokeDashoffset: len }, { strokeDashoffset: 0, duration: 1.2, ease: "power2.inOut", scrollTrigger: { trigger: el, start: "top 70%" } });
      }
    }, el);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={root} aria-labelledby="tools-title" className="overflow-hidden bg-white py-28 md:py-36">
      <h2
        id="tools-title"
        className="px-5 text-center text-[clamp(2.2rem,4.6vw,4.6rem)] font-semibold leading-[1.05] tracking-[-0.045em] text-bordo/35"
      >
        Learned by doing,
        <br />
        sharpened on{" "}
        <span className="relative inline-block text-bordo">
          real shoots
          <svg viewBox="0 0 300 90" className="pointer-events-none absolute -inset-x-[8%] -inset-y-[22%] h-[144%] w-[116%]" preserveAspectRatio="none" aria-hidden>
            <path
              data-circle
              d="M150 6C70 6 8 22 8 46c0 26 70 40 150 38 78-2 136-18 134-40C290 20 220 6 140 10"
              fill="none"
              stroke="#6c151e"
              strokeWidth="4"
              strokeLinecap="round"
            />
          </svg>
        </span>
      </h2>
      <div className="mt-16 space-y-8">
        {rows.map((r, ri) => (
          <div key={ri} className="flex overflow-hidden">
            <div
              className="flex w-max animate-marquee gap-6 pr-6 [animation-duration:36s]"
              style={ri === 1 ? { animationDirection: "reverse" } : undefined}
            >
              {[...r, ...r, ...r, ...r].map((t, i) => (
                <ToolTile key={i} t={t} />
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
