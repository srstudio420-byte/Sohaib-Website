"use client";

import { useEffect, useRef } from "react";
import { gsap } from "@/lib/gsap";
import { fashionDesigns } from "@/data/personal";
import { openLightbox } from "../fx/Lightbox";
import Media from "../ui/Media";

const WORD = "Fashion Designs";

/**
 * FASHION DESIGNS — sits just before Video Editing and mirrors its idea.
 * 1. "FashionDesigns" builds letter by letter (each letter zooms in).
 * 2. Ten cards swipe across the screen as you scroll, like a 3D coverflow:
 *    the card in the centre stands straight and large, the others turn away,
 *    tilt and shrink. A counter and progress line follow along.
 * Content: `fashionDesigns` in src/data/personal.ts
 */
export default function FashionSwipe() {
  const root = useRef<HTMLElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const counter = useRef<HTMLSpanElement>(null);
  const bar = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = root.current;
    const tr = track.current;
    if (!el || !tr) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      tr.style.transform = "none";
      return;
    }
    const cards = gsap.utils.toArray<HTMLElement>("[data-fcard]", el);
    const total = cards.length;

    /** Turn, tilt and scale every card by its distance from the screen centre. */
    const coverflow = () => {
      const mid = window.innerWidth / 2;
      let nearest = 0;
      let best = Infinity;
      cards.forEach((c, i) => {
        const r = c.getBoundingClientRect();
        const d = gsap.utils.clamp(-1.6, 1.6, (r.left + r.width / 2 - mid) / mid);
        const ad = Math.abs(d);
        if (ad < best) {
          best = ad;
          nearest = i;
        }
        gsap.set(c.firstElementChild, {
          transformPerspective: 1100,
          rotateY: -d * 38,
          rotateZ: d * 5,
          scale: 1.06 - Math.min(ad, 1) * 0.24,
          y: `${ad * 4}vh`,
          opacity: 1 - Math.max(0, ad - 1) * 0.9,
        });
      });
      if (counter.current) counter.current.textContent = String(nearest + 1).padStart(2, "0");
    };

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: el,
          start: "top top",
          end: "bottom bottom",
          scrub: 0.7,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            if (bar.current) bar.current.style.transform = `scaleX(${self.progress})`;
          },
        },
        onUpdate: coverflow,
      });
      tl.fromTo(
        "[data-fletter]",
        { scale: 2.6, opacity: 0 },
        { scale: 1, opacity: 1, stagger: 0.02, duration: 0.2, ease: "power2.out" },
        0,
      );
      // Track starts just off the right edge and swipes left until the last card is centred.
      tl.fromTo(
        tr,
        { x: () => window.innerWidth },
        {
          x: () => {
            const last = cards[total - 1];
            return window.innerWidth / 2 - (last.offsetLeft + last.offsetWidth / 2);
          },
          ease: "none",
          duration: 1,
        },
        0.12,
      );
      tl.to({}, { duration: 0.1 });
      coverflow();
    }, el);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={root} aria-labelledby="fd-title" className="relative h-[420vh] bg-cream max-md:h-[340vh]">
      <div className="sticky top-0 h-[100svh] overflow-hidden">
        <h2
          id="fd-title"
          className="absolute inset-x-0 top-[78%] flex -translate-y-1/2 select-none justify-center whitespace-nowrap text-[clamp(2.2rem,11vw,13rem)] font-semibold leading-none tracking-[-0.06em] text-[#e9c39d] max-md:top-[74%]"
        >
          <span className="sr-only">Fashion Designs</span>
          {WORD.split("").map((ch, i) => (
            <span key={i} data-fletter aria-hidden className="inline-block origin-center">
              {ch === " " ? "\u00A0" : ch}
            </span>
          ))}
        </h2>

        <div className="absolute inset-x-0 top-[9vh] [perspective:1400px] max-md:top-[12vh]">
          <div
            ref={track}
            className="flex w-max items-center gap-[1.6vw] will-change-transform max-md:gap-4"
            style={{ transform: "translateX(100vw)" }}
          >
            {fashionDesigns.map((f, i) => (
              <div
                key={f.src}
                data-fcard
                data-cursor="View"
                onClick={(e) => openLightbox(fashionDesigns, i, e.currentTarget)}
                className="cursor-pointer w-[min(21vw,36vh,400px)] shrink-0 max-md:w-[62vw]"
              >
                <div className="relative overflow-hidden rounded-[14px] shadow-[0_28px_50px_rgba(108,21,30,0.28)] [transform-style:preserve-3d]">
                  <Media
                    src={f.src}
                    video={f.video}
                    alt={`Fashion design ${i + 1}`}
                    ratio={`${f.w}/${f.h}`}
                    className="!bg-black"
                    sizes="(max-width: 768px) 66vw, 420px"
                  />
                  <span className="absolute left-3 top-3 rounded-full bg-bordo px-2.5 py-1 text-[11px] font-medium tracking-[0.12em] text-cream">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="absolute inset-x-0 bottom-[5vh] mx-auto flex w-[min(420px,80vw)] items-center gap-4 text-[13px] tracking-[0.2em] text-bordo">
          <span>
            <span ref={counter}>01</span> / {String(fashionDesigns.length).padStart(2, "0")}
          </span>
          <span className="relative h-[2px] flex-1 overflow-hidden rounded-full bg-bordo/20">
            <span ref={bar} className="absolute inset-0 origin-left bg-accent" style={{ transform: "scaleX(0)" }} />
          </span>
          <span className="uppercase">Swipe</span>
        </div>
      </div>
    </section>
  );
}
