"use client";

import { useEffect, useRef } from "react";
import { gsap } from "@/lib/gsap";
import { offers, type Shot } from "@/data/offers";
import { cn } from "@/lib/utils";
import Media from "../ui/Media";
import ConnectButtons, { WhatsAppIcon, whatsappUrl } from "../ui/ConnectButtons";

const themes = [
  { card: "bg-black text-cream", soft: "text-cream/80", chip: "border-cream/30", btn: "bg-cream text-bordo hover:bg-white" },
  { card: "bg-white text-bordo", soft: "text-ink", chip: "border-bordo/25", btn: "bg-bordo text-cream hover:bg-black" },
  { card: "bg-bordo text-cream", soft: "text-cream/85", chip: "border-cream/30", btn: "bg-cream text-bordo hover:bg-white" },
];

const cardBase =
  "relative flex h-[min(78svh,720px)] w-full origin-top overflow-hidden rounded-[26px] shadow-[0_-14px_50px_rgba(15,61,58,0.22)] md:rounded-[36px]";

/** Three pieces of real work that open like a hand of cards. */
function Fan({ shots }: { shots: [Shot, Shot, Shot] }) {
  return (
    <div className="relative min-h-0 flex-1 md:h-full" aria-hidden>
      {[0, 2, 1].map((n) => (
        <div key={n} data-shot={n} className="absolute left-1/2 top-1/2 aspect-[3/4] h-[86%] -translate-x-1/2 -translate-y-1/2 md:h-[min(64%,31vw)]">
          <Media
            src={shots[n].src}
            video={shots[n].video}
            alt=""
            className="h-full w-full rounded-[14px] shadow-[0_22px_44px_rgba(0,0,0,0.35)] md:rounded-[18px]"
            sizes="(max-width: 768px) 45vw, 340px"
          />
        </div>
      ))}
    </div>
  );
}

/**
 * SERVICES I OFFER
 * Every service is a full card that pins; the next one slides over it while the
 * old one shrinks back. As a card arrives its title rises and its work fans out.
 * The last card is the free consultation. Text and work: src/data/offers.ts
 */
export default function ServiceStack() {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const ctx = gsap.context(() => {
      const spread = [
        { xPercent: -112, yPercent: -44, rotate: -11, scale: 0.86 },
        { xPercent: -50, yPercent: -50, rotate: 2, scale: 1 },
        { xPercent: 12, yPercent: -44, rotate: 12, scale: 0.86 },
      ];
      const items = gsap.utils.toArray<HTMLElement>("[data-offer]");
      items.forEach((item, i) => {
        const shots = [...item.querySelectorAll<HTMLElement>("[data-shot]")];
        // Tailwind centres with `translate`; from here on GSAP owns the position.
        gsap.set(shots, { translate: "none" });
        if (still) {
          shots.forEach((s) => gsap.set(s, spread[Number(s.dataset.shot)]));
          return;
        }
        const tl = gsap.timeline({ scrollTrigger: { trigger: item, start: "top 62%", toggleActions: "play none none reverse" } });
        tl.from(item.querySelectorAll("[data-rise]"), { yPercent: 110, stagger: 0.09, duration: 0.9, ease: "expo.out" }, 0);
        tl.from(item.querySelectorAll("[data-soft]"), { y: 24, opacity: 0, stagger: 0.05, duration: 0.7, ease: "power3.out" }, 0.2);
        shots.forEach((s) => {
          const to = spread[Number(s.dataset.shot)];
          tl.fromTo(s, { xPercent: -50, yPercent: 30, rotate: 0, scale: 0.7, opacity: 0 }, { ...to, opacity: 1, duration: 1.1, ease: "back.out(1.3)" }, 0.12);
        });
        const next = items[i + 1];
        if (next) {
          gsap.to(item.firstElementChild, {
            scale: 0.92,
            ease: "none",
            scrollTrigger: { trigger: next, start: "top bottom", end: "top 12%", scrub: true },
          });
        }
      });
      if (!still) {
        gsap.from("[data-offers-title] [data-rise]", {
          yPercent: 110,
          stagger: 0.1,
          duration: 1.1,
          ease: "expo.out",
          scrollTrigger: { trigger: el, start: "top 75%" },
        });
      }
    }, el);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={root} id="services" aria-labelledby="offers-title" className="scroll-mt-10 bg-cream px-3 pb-24 pt-12 md:px-[3vw] md:pb-32">
      <h2
        id="offers-title"
        data-offers-title
        className="px-2 text-[clamp(2.6rem,6vw,6rem)] font-semibold leading-[1] tracking-[-0.05em] text-bordo md:px-[3vw]"
      >
        <span className="block overflow-hidden pb-[0.14em]"><span data-rise className="block">What I can</span></span>
        <span className="-mt-[0.14em] block overflow-hidden pb-[0.14em]"><span data-rise className="block">do for you.</span></span>
      </h2>

      <ol className="mt-10 md:mt-14">
        {offers.map((o, i) => {
          const t = themes[i % themes.length];
          return (
            <li key={o.title} data-offer className="sticky top-[max(92px,12svh)] mb-[10svh]">
              <article className={cn(cardBase, "flex-col gap-4 p-5 md:flex-row md:gap-0 md:p-[3.4vw]", t.card)}>
                <div className="flex shrink-0 flex-col md:w-[50%]">
                  <p data-soft className={cn("text-[13px] tracking-[0.2em]", t.soft)}>
                    {String(i + 1).padStart(2, "0")} / {String(offers.length).padStart(2, "0")}
                  </p>
                  <h3 className="mt-2 text-[clamp(2.3rem,min(6.6vw,12svh),7rem)] font-semibold leading-[0.98] tracking-[-0.055em] md:mt-auto">
                    {o.title.split(" ").map((w) => (
                      <span key={w} className="-mt-[0.12em] block overflow-hidden pb-[0.16em] first:mt-0">
                        <span data-rise className="block">{w}</span>
                      </span>
                    ))}
                  </h3>
                  <p data-soft className={cn("mt-1 max-w-[30em] text-[15px] leading-snug md:mt-3 md:text-[clamp(1.05rem,1.35vw,1.35rem)]", t.soft)}>
                    {o.text}
                  </p>
                  <ul className="mt-3 flex flex-wrap gap-1.5 md:mt-5 md:gap-2">
                    {o.points.map((p) => (
                      <li key={p} data-soft className={cn("rounded-full border px-3 py-1 text-[13px] md:px-4 md:py-1.5 md:text-[15px]", t.chip)}>
                        {p}
                      </li>
                    ))}
                  </ul>
                  <div data-soft className="mt-6 max-md:hidden">
                    <AskLink title={o.title} className={t.btn} />
                  </div>
                </div>
                <Fan shots={o.shots} />
                <div data-soft className="md:hidden">
                  <AskLink title={o.title} className={cn(t.btn, "w-full")} />
                </div>
              </article>
            </li>
          );
        })}

        <li data-offer className="sticky top-[max(92px,12svh)]">
          <div className={cn(cardBase, "flex-col items-center justify-center bg-black px-5 text-center text-cream")}>
            {/* Turning seal */}
            <svg viewBox="0 0 200 200" className="absolute right-[4%] top-[5%] h-[clamp(92px,13vw,190px)] w-[clamp(92px,13vw,190px)] animate-spin-slow [animation-duration:16s]" aria-hidden>
              <circle cx="100" cy="100" r="98" fill="#ee6a2c" />
              <defs>
                <path id="seal-path" d="M100 100m-72 0a72 72 0 1 1 144 0a72 72 0 1 1 -144 0" />
              </defs>
              <text fill="#0f3d3a" fontSize="23" fontWeight="600" letterSpacing="3.4">
                <textPath href="#seal-path" textLength="440">FREE CONSULTATION • FREE •</textPath>
              </text>
              <path d="M100 62l9 29 29 9-29 9-9 29-9-29-29-9 29-9z" fill="#0f3d3a" />
            </svg>
            <h3 className="text-[clamp(2.7rem,min(10.5vw,20svh),11rem)] font-semibold leading-[0.95] tracking-[-0.06em]">
              <span className="block overflow-hidden pb-[0.1em]"><span data-rise className="block">Free</span></span>
              <span className="-mt-[0.1em] block overflow-hidden px-[0.06em] pb-[0.1em]"><span data-rise className="block">Consultation</span></span>
            </h3>
            <p data-soft className="mt-3 max-w-xl text-[clamp(1.05rem,1.5vw,1.45rem)] leading-snug text-cream/85">
              Not sure what you need yet? Message me and we will talk your idea through. It costs nothing.
            </p>
            <div data-soft className="mt-8 w-full">
              <ConnectButtons message="Hi Sohaib, I would like a free consultation about my project." />
            </div>
          </div>
        </li>
      </ol>
    </section>
  );
}

function AskLink({ title, className }: { title: string; className?: string }) {
  return (
    <a
      href={whatsappUrl(`Hi Sohaib, I am interested in ${title}.`)}
      target="_blank"
      rel="noreferrer"
      aria-label={`Ask about ${title} on WhatsApp`}
      className={cn("inline-flex h-12 items-center justify-center gap-2.5 rounded-full px-6 text-[16px] font-medium transition-colors duration-300", className)}
    >
      <WhatsAppIcon className="h-5 w-5" />
      Ask about this
    </a>
  );
}
