"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import { gsap } from "@/lib/gsap";
import { services, type Service } from "@/data/services";

/** Spirograph disc with a cut-out shape, drawn in SVG. */
function CardArt({ s, id }: { s: Service; id: string }) {
  const shape = {
    circle: <circle cx="100" cy="100" r="26" fill="#000" />,
    square: <rect x="73" y="73" width="54" height="54" fill="#000" transform="rotate(-4 100 100)" />,
    triangle: <polygon points="100,68 132,126 68,126" fill="#000" />,
    diamond: <rect x="78" y="78" width="44" height="44" fill="#000" transform="rotate(45 100 100)" />,
  }[s.art];
  return (
    <svg viewBox="0 0 200 200" className="h-full w-full" aria-hidden>
      <defs>
        <linearGradient id={`g-${id}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor={s.from} />
          <stop offset="100%" stopColor={s.to} />
        </linearGradient>
      </defs>
      <circle cx="100" cy="100" r="96" fill={`url(#g-${id})`} />
      {Array.from({ length: 14 }).map((_, i) => (
        <ellipse
          key={i}
          cx="100"
          cy="100"
          rx={96 - i * 2.2}
          ry={60 + i * 2.5}
          fill="none"
          stroke="rgba(255,255,255,0.35)"
          strokeWidth="0.6"
          transform={`rotate(${i * 13} 100 100)`}
        />
      ))}
      {shape}
    </svg>
  );
}

const tilts = [5, -4, 3, -5];

export default function ServicesFan() {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      el.style.backgroundColor = "#f2e7da";
      return;
    }
    const mm = gsap.matchMedia();
    const ctx = gsap.context(() => {
      mm.add("(min-width: 768px)", () => {
        const tl = gsap.timeline({
          scrollTrigger: { trigger: el, start: "top top", end: "+=170%", scrub: 0.8, pin: true },
        });
        // 1) cards rise tilted and overlapping, 2) labels colour in, 3) they straighten into a spaced row
        tl.fromTo(el, { backgroundColor: "#ffffff" }, { backgroundColor: "#f2e7da", duration: 1 }, 0.4)
          .fromTo("[data-card]", { y: "70vh", rotate: (i) => tilts[i] * 2.2 }, { y: "4vh", rotate: (i) => tilts[i], stagger: 0.12, duration: 1, ease: "power2.out" }, 0)
          .fromTo("[data-label]", { clipPath: "inset(0 0 100% 0)" }, { clipPath: "inset(0 0 0% 0)", stagger: 0.1, duration: 0.5 }, 0.7)
          .fromTo("[data-label-text]", { y: 24, opacity: 0 }, { y: 0, opacity: 1, stagger: 0.1, duration: 0.4 }, 0.9)
          .to("[data-card]", { y: 0, rotate: 0, x: (i) => (i - 1.5) * 26, duration: 0.8, ease: "power2.inOut" }, 1.5)
          .to({}, { duration: 0.3 });
      });
      mm.add("(max-width: 767px)", () => {
        gsap.set(el, { backgroundColor: "#f2e7da" });
        gsap.utils.toArray<HTMLElement>("[data-card]").forEach((c, i) => {
          gsap.from(c, { y: 80, rotate: 0, opacity: 0, duration: 1, ease: "expo.out", scrollTrigger: { trigger: c, start: "top 90%" }, delay: (i % 2) * 0.08 });
        });
      });
    }, el);
    return () => {
      ctx.revert();
      mm.revert();
    };
  }, []);

  return (
    <section
      ref={root}
      aria-labelledby="services-title"
      className="relative flex min-h-[100svh] flex-col items-center justify-center overflow-hidden bg-white px-4 py-24 md:py-0"
    >
      <h2
        id="services-title"
        className="text-center text-[clamp(2.8rem,6.6vw,6.2rem)] font-bold leading-[0.95] tracking-[-0.055em] text-taupe"
      >
        What I can
        <br />
        Help you with?
      </h2>

      <ul className="mt-10 grid w-full max-w-[1100px] grid-cols-2 gap-5 md:mt-6 md:flex md:justify-center md:gap-0">
        {services.map((s, i) => (
          <li key={s.title} data-card className="md:-mx-1.5 md:w-[23%]" style={{ rotate: `${tilts[i]}deg` }}>
            <Link
              href={s.href}
              className="group block transition-transform duration-500 ease-expo hover:z-10 hover:-translate-y-4 hover:scale-[1.04] hover:rotate-[calc(var(--r)*-1)]"
              style={{ ["--r" as string]: `${tilts[i]}deg` }}
              aria-label={`${s.title}: ${s.skills}`}
            >
              <div className="relative overflow-hidden rounded-[16px] shadow-[0_18px_40px_rgba(0,0,0,0.18)]">
                <div className="relative z-10 aspect-[1/0.92] rounded-[16px] bg-black p-[14%]">
                  <div className="h-full w-full transition-transform duration-700 ease-expo group-hover:rotate-[25deg] group-hover:scale-105">
                    <CardArt s={s} id={String(i)} />
                  </div>
                </div>
                <div className="relative -mt-5 h-[92px] bg-white md:h-[clamp(92px,8vw,116px)]">
                  <div
                    data-label
                    className="absolute inset-0 flex items-end justify-center px-3 pb-4 pt-8"
                    style={{ background: `linear-gradient(110deg, ${s.from}, ${s.to})` }}
                  >
                    <span data-label-text className="text-center text-[clamp(0.95rem,1.55vw,1.4rem)] font-semibold leading-tight tracking-[-0.02em] text-white">
                      {s.title}
                    </span>
                  </div>
                </div>
              </div>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
