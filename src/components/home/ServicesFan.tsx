"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef } from "react";
import { gsap } from "@/lib/gsap";
import { services } from "@/data/services";

const tilts = [5, -4, 3, -5];

export default function ServicesFan() {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      el.style.backgroundColor = "#f5dabf";
      return;
    }
    const mm = gsap.matchMedia();
    const ctx = gsap.context(() => {
      mm.add("(min-width: 768px)", () => {
        const tl = gsap.timeline({
          scrollTrigger: { trigger: el, start: "top top", end: "+=170%", scrub: 0.8, pin: true },
        });
        // 1) cards rise tilted and overlapping, 2) labels colour in, 3) they straighten into a spaced row
        tl.fromTo(el, { backgroundColor: "#fdf6ee" }, { backgroundColor: "#f5dabf", duration: 1 }, 0.4)
          .fromTo("[data-card]", { y: "70vh", rotate: (i) => tilts[i] * 2.2 }, { y: "4vh", rotate: (i) => tilts[i], stagger: 0.12, duration: 1, ease: "power2.out" }, 0)
          .fromTo("[data-label]", { clipPath: "inset(0 0 100% 0)" }, { clipPath: "inset(0 0 0% 0)", stagger: 0.1, duration: 0.5 }, 0.7)
          .fromTo("[data-label-text]", { y: 24, opacity: 0 }, { y: 0, opacity: 1, stagger: 0.1, duration: 0.4 }, 0.9)
          .to("[data-card]", { y: 0, rotate: 0, x: (i) => (i - 1.5) * 26, duration: 0.8, ease: "power2.inOut" }, 1.5)
          .to({}, { duration: 0.3 });
      });
      mm.add("(max-width: 767px)", () => {
        gsap.set(el, { backgroundColor: "#f5dabf" });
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

      <ul className="mt-16 grid w-full max-w-[1100px] grid-cols-2 gap-x-5 gap-y-14 md:mt-14 md:flex md:justify-center md:gap-0">
        {services.map((s, i) => (
          <li key={s.title} data-card className="md:-mx-1.5 md:w-[23%]" style={{ rotate: `${tilts[i]}deg` }}>
            <Link
              href={s.href}
              className="group relative block transition-transform duration-500 ease-expo hover:z-10 hover:-translate-y-4 hover:scale-[1.04] hover:rotate-[calc(var(--r)*-1)]"
              style={{ ["--r" as string]: `${tilts[i]}deg` }}
              aria-label={`${s.title}: ${s.skills}`}
            >
              <div className="relative overflow-hidden rounded-[16px] shadow-[0_18px_40px_rgba(0,0,0,0.18)]">
                <div className="relative z-10 aspect-[1/0.92] overflow-hidden rounded-[16px] bg-black">
                  {/* Coloured glow behind the object; brighter on hover */}
                  <div
                    className="absolute inset-0 opacity-60 transition-opacity duration-700 group-hover:opacity-100"
                    style={{ background: `radial-gradient(circle at 50% 58%, ${s.from} 0%, transparent 62%)` }}
                    aria-hidden
                  />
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
              {/* 3D object: pops out of the top of the card, floats, lifts on hover */}
              <div className="pointer-events-none absolute inset-x-[2%] top-[-11%] z-20 aspect-square">
                <div className="h-full w-full animate-float" style={{ animationDelay: `${i * -1.3}s` }}>
                  <div className="relative h-full w-full transition-transform duration-700 ease-expo group-hover:-translate-y-[8%] group-hover:-rotate-[8deg] group-hover:scale-[1.08]">
                    <Image
                      src={s.image}
                      alt=""
                      fill
                      sizes="(max-width: 768px) 45vw, 260px"
                      className="object-contain drop-shadow-[0_22px_22px_rgba(0,0,0,0.45)]"
                    />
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
