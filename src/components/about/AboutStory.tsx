"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowDown } from "lucide-react";
import { gsap } from "@/lib/gsap";
import { personal } from "@/data/personal";
import { experience } from "@/data/experience";
import { aboutStats, process, values } from "@/data/about";
import Media from "../ui/Media";
import ClientReel from "./ClientReel";
import { cn } from "@/lib/utils";

type Side = "left" | "right";
type Block = { side: Side; tag: string; wide?: boolean; body: React.ReactNode };

/**
 * ABOUT STORY
 * 1. Dark green opening: the giant first name with a bordo "About Me" sticker.
 * 2. Scrolling turns the page cream, the name fades back and the photo card
 *    rises into the centre, where it stays pinned.
 * 3. Story blocks pass on the left and right of the photo. The photo leans
 *    toward the block you are reading and its sticker changes with it.
 * On phones the photo sits once at the top and the blocks stack below it.
 */
export default function AboutStory() {
  const root = useRef<HTMLElement>(null);
  const [active, setActive] = useState(0);

  const current = experience[0];
  const blocks: Block[] = [
    {
      side: "left",
      tag: "That's me",
      body: (
        <>
          <p className="text-[clamp(1.1rem,1.5vw,1.4rem)] font-medium text-black">Hello, I&apos;m</p>
          <h2 className="mt-1 text-[clamp(2.6rem,4.4vw,4.6rem)] font-semibold leading-[0.95] tracking-[-0.045em] text-bordo">
            {personal.name}
          </h2>
          <p className="mt-5 text-[15px] leading-relaxed text-ink md:text-[17px]">{personal.intro.lead}</p>
          <p className="mt-4 text-[15px] leading-relaxed text-ink md:text-[17px]">{personal.intro.paragraphs[0]}</p>
        </>
      ),
    },
    {
      side: "right",
      tag: "The process",
      body: (
        <>
          <p className="eyebrow !text-bordo/70">How I work</p>
          <ol className="mt-5 space-y-7">
            {process.map((p, i) => (
              <li key={p.word} data-pop className="flex gap-4">
                <span className="mt-2 text-[12px] tracking-[0.2em] text-bordo/60">0{i + 1}</span>
                <div>
                  <p className="text-[clamp(2.2rem,3.6vw,3.6rem)] font-semibold leading-none tracking-[-0.05em] text-bordo">{p.word}</p>
                  <p className="mt-2 text-[15px] leading-relaxed text-ink">{p.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </>
      ),
    },
    {
      side: "left",
      tag: `${current.company} · now`,
      wide: true,
      body: (
        <>
          <p className="eyebrow !text-bordo/70">Right now</p>
          <div className="mt-5 rounded-[24px] bg-black p-6 text-white shadow-[0_24px_50px_rgba(15,61,58,0.25)] md:p-8">
            <div className="flex items-center justify-between gap-3">
              <span className="rounded-full bg-cream px-3 py-1 text-[12px] font-medium text-bordo">{current.duration} &amp; counting</span>
              <span className="flex items-center gap-2 text-[12px] text-mist">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-cream opacity-70" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-cream" />
                </span>
                Live
              </span>
            </div>
            <p className="mt-5 text-[clamp(2.1rem,3.2vw,3.4rem)] font-semibold leading-none tracking-[-0.045em]">{current.role}</p>
            <p className="mt-3 text-[17px] text-cream">
              {current.company} · {current.descriptor}
            </p>
            <p className="mb-3 mt-7 border-t border-white/15 pt-5 text-[15px] text-white/80">Clients I have worked with</p>
            <div className="-mx-6 md:-mx-8">
              <ClientReel />
            </div>
          </div>
        </>
      ),
    },
    {
      side: "right",
      tag: "By the numbers",
      body: (
        <>
          <p className="eyebrow !text-bordo/70">So far</p>
          <ul className="mt-5 space-y-6">
            {aboutStats.map((s) => (
              <li key={s.label} data-pop className="border-b border-bordo/15 pb-5">
                <p className="text-[clamp(3rem,5vw,5rem)] font-semibold leading-none tracking-[-0.05em] text-bordo">
                  <span data-count={s.value}>{s.value}</span>
                  {s.suffix}
                </p>
                <p className="mt-2 text-[15px] leading-snug text-ink">{s.label}</p>
              </li>
            ))}
          </ul>
        </>
      ),
    },
    {
      side: "left",
      tag: "Values",
      body: (
        <>
          <p className="eyebrow !text-bordo/70">What I care about</p>
          <ul className="mt-5 space-y-6">
            {values.map((v) => (
              <li key={v.title} data-pop>
                <p className="text-[clamp(1.5rem,2.2vw,2.1rem)] font-semibold leading-tight tracking-[-0.035em] text-bordo">{v.title}</p>
                <p className="mt-1.5 text-[15px] leading-relaxed text-ink">{v.text}</p>
              </li>
            ))}
          </ul>
        </>
      ),
    },
    {
      side: "right",
      tag: "Since 2018",
      body: (
        <>
          <p className="eyebrow !text-bordo/70">The journey</p>
          <ol className="relative mt-5 space-y-5 border-l-2 border-bordo/20 pl-6">
            {experience.map((e, i) => (
              <li key={e.role + e.company} data-pop className="relative">
                <span
                  className={cn(
                    "absolute -left-[31px] top-1.5 h-3 w-3 rounded-full border-2 border-bordo",
                    i === 0 ? "bg-bordo" : "bg-cream",
                  )}
                />
                <p className="text-[12px] tracking-[0.12em] text-bordo/70">
                  {e.period}
                  {e.duration ? ` · ${e.duration}` : ""}
                </p>
                <p className="mt-0.5 text-[17px] font-semibold leading-snug text-black">{e.role}</p>
                <p className="text-[14px] text-ink">
                  {e.company} · {e.descriptor}
                </p>
              </li>
            ))}
          </ol>
        </>
      ),
    },
    {
      side: "left",
      tag: "Still curious",
      body: (
        <>
          <p className="text-[clamp(2.2rem,3.8vw,3.8rem)] font-semibold leading-[1] tracking-[-0.045em] text-bordo/45">
            Always shooting.
            <br />
            <span className="text-bordo">Always learning.</span>
          </p>
          <p className="mt-5 text-[15px] leading-relaxed text-ink md:text-[17px]">{personal.intro.paragraphs[2]}</p>
        </>
      ),
    },
  ];

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const mm = gsap.matchMedia();
    const ctx = gsap.context(() => {
      // Which block is being read: drives the photo's lean and sticker.
      gsap.utils.toArray<HTMLElement>("[data-block]").forEach((b, i) => {
        gsap.timeline({
          scrollTrigger: { trigger: b, start: "top 55%", end: "bottom 45%", onToggle: (s) => s.isActive && setActive(i) },
        });
        if (reduce) return;
        gsap.from(b.querySelectorAll("[data-pop]"), {
          y: 36,
          opacity: 0,
          stagger: 0.08,
          duration: 0.9,
          ease: "expo.out",
          scrollTrigger: { trigger: b, start: "top 75%" },
        });
        b.querySelectorAll<HTMLElement>("[data-count]").forEach((n) => {
          const to = Number(n.dataset.count);
          const o = { v: 0 };
          gsap.to(o, {
            v: to,
            duration: 1.6,
            ease: "power2.out",
            scrollTrigger: { trigger: n, start: "top 85%" },
            onUpdate: () => (n.textContent = String(Math.round(o.v))),
          });
        });
      });
      if (reduce) return;

      const opening = { trigger: "[data-opening]", start: "top top", end: "55% top", scrub: 0.6 };

      mm.add("(min-width: 1024px)", () => {
        gsap.fromTo("[data-reveal]", { clipPath: "circle(0% at 50% 62%)" }, { clipPath: "circle(150% at 50% 62%)", ease: "power1.in", scrollTrigger: opening });
        gsap.fromTo("[data-bigname]", { color: "#f5dabf" }, { color: "#ecd0b2", ease: "none", scrollTrigger: opening });
        gsap.to("[data-sticker]", { y: -60, opacity: 0, rotate: -20, ease: "none", scrollTrigger: { ...opening, end: "40% top" } });
        gsap.to("[data-hint]", { opacity: 0, ease: "none", scrollTrigger: { ...opening, end: "20% top" } });
        gsap.fromTo(
          "[data-photo]",
          { y: "85vh", rotate: -10, scale: 0.85 },
          { y: "0vh", rotate: 0, scale: 1, ease: "power2.out", scrollTrigger: opening },
        );
        gsap.to("[data-bigname]", { xPercent: -8, ease: "none", scrollTrigger: { trigger: el, start: "top top", end: "bottom bottom", scrub: 1 } });
      });
    }, el);
    return () => {
      ctx.revert();
      mm.revert();
    };
  }, []);

  const lean = blocks[active]?.side === "left" ? -4 : 4;

  return (
    <section ref={root} aria-label={`About ${personal.name}`} className="relative bg-black max-lg:bg-cream">
      {/* Pinned layer: giant name, sticker and the photo card */}
      <div className="sticky top-0 h-[100svh] overflow-hidden max-lg:relative">
        <div data-reveal className="absolute inset-0 bg-cream max-lg:hidden" style={{ clipPath: "circle(0% at 50% 62%)" }} aria-hidden />
        <h1
          data-bigname
          className="absolute inset-x-0 top-1/2 -translate-y-1/2 select-none whitespace-nowrap text-center text-[clamp(5rem,24vw,26rem)] font-semibold leading-none tracking-[-0.06em] text-cream max-lg:top-[16%] max-lg:text-[30vw] max-lg:text-[#ecd0b2]"
        >
          <span className="sr-only">About {personal.name}: </span>
          {personal.firstName}
        </h1>

        <div
          data-sticker
          className="absolute left-1/2 top-[calc(50%-15vw)] z-20 -translate-x-1/2 -rotate-6 max-lg:hidden"
          aria-hidden
        >
          <span className="flex animate-[bounce_2.4s_ease-in-out_infinite] flex-col items-center">
            <span className="rounded-full bg-bordo px-5 py-2 text-[clamp(1rem,1.6vw,1.6rem)] font-semibold text-cream shadow-[0_12px_30px_rgba(0,0,0,0.3)]">
              About Me
            </span>
            <ArrowDown className="mt-1 h-6 w-6 text-bordo" />
          </span>
        </div>

        <p data-hint className="absolute inset-x-0 bottom-8 text-center text-[12px] uppercase tracking-[0.3em] text-cream/60 max-lg:hidden">
          Scroll to meet me
        </p>

        <div className="absolute inset-0 z-10 grid place-items-center max-lg:items-end max-lg:pb-[7svh]">
        <div data-photo className="w-[min(26vw,420px)] max-lg:w-[68vw] max-lg:max-w-[360px] lg:[transform:translateY(85vh)]">
          <div
            className="relative transition-transform duration-700 ease-expo"
            style={{ transform: `rotate(${lean}deg)` }}
          >
            <Media
              src={personal.aboutPortrait || personal.portrait}
              alt={`Portrait of ${personal.name}`}
              label="Your photograph"
              hint="personal.aboutPortrait"
              ratio="3/4"
              priority
              className="rounded-[22px] shadow-[0_40px_80px_rgba(15,61,58,0.35)] ![background:radial-gradient(120%_90%_at_50%_15%,#a52a37,#6c151e_55%,#3d0a10)]"
              sizes="(max-width: 1024px) 70vw, 420px"
            />
            <span
              key={active}
              className="absolute -bottom-4 left-1/2 -translate-x-1/2 animate-[tagpop_0.5s_cubic-bezier(0.16,1,0.3,1)] whitespace-nowrap rounded-full bg-bordo px-4 py-2 text-[13px] font-medium text-cream shadow-[0_10px_24px_rgba(108,21,30,0.35)]"
            >
              {blocks[active]?.tag}
            </span>
          </div>
        </div>
        </div>
      </div>

      {/* Story blocks pass over the pinned layer on desktop */}
      <div className="relative z-20 lg:-mt-[100svh]">
        <div data-opening className="h-[150svh] max-lg:hidden" aria-hidden />
        {blocks.map((b, i) => (
          <div
            key={i}
            data-block
            className={cn(
              "flex items-center px-5 py-12 lg:min-h-[90svh] lg:px-[5vw] lg:py-16",
              b.side === "right" && "lg:justify-end",
              b.wide && "lg:pl-[2.4vw]",
            )}
          >
            <div className={cn("w-full min-w-0", b.wide ? "lg:w-[34vw] lg:max-w-[640px]" : "lg:w-[29vw] lg:max-w-[480px]")}>{b.body}</div>
          </div>
        ))}
        <div className="h-[20svh] max-lg:hidden" aria-hidden />
      </div>
    </section>
  );
}
