"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import { ArrowUpRight } from "lucide-react";
import { gsap } from "@/lib/gsap";
import { personal, reels } from "@/data/personal";
import Media from "../ui/Media";
import { openLightbox } from "../fx/Lightbox";

const WORD = "VideoEditing";

/**
 * VIDEO EDITING + CLOSING CTA
 * 1. "VideoEditing" builds letter by letter (each letter zooms in from the viewer).
 * 2. The reels rise from below and lock into place at the top (one row, 3 + 2 on phones).
 * 3. The background floods bordo for the call-to-action, then fades back to
 *    white as the footer arrives.
 */
export default function VideoFinale() {
  const root = useRef<HTMLDivElement>(null);
  const stage = useRef<HTMLElement>(null);
  const cta = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = root.current;
    if (!el || !stage.current || !cta.current) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      el.style.backgroundColor = "#6c151e";
      return;
    }
    const ctx = gsap.context(() => {
      const st = { trigger: stage.current, start: "top top", end: "bottom bottom", scrub: 0.6 };
      const tl = gsap.timeline({ scrollTrigger: st });
      tl.fromTo(
        "[data-letter]",
        { scale: 2.6, opacity: 0, color: "#fdf6ee" },
        { scale: 1, opacity: 1, color: "#ead2b8", stagger: 0.05, duration: 0.35, ease: "power2.out" },
        0,
      );
      gsap.utils.toArray<HTMLElement>("[data-reel]").forEach((r, i) => {
        tl.fromTo(r, { y: "115vh" }, { y: "0vh", duration: 0.45, ease: "power2.out" }, 0.55 + i * 0.12);
      });
      tl.to({}, { duration: 0.25 });

      gsap.fromTo(
        el,
        { backgroundColor: "#fdf6ee" },
        { backgroundColor: "#6c151e", ease: "none", scrollTrigger: { trigger: cta.current, start: "top 90%", end: "top 35%", scrub: true } },
      );
      gsap.fromTo(
        el,
        { backgroundColor: "#6c151e" },
        { backgroundColor: "#fdf6ee", ease: "none", immediateRender: false, scrollTrigger: { trigger: cta.current, start: "bottom 75%", end: "bottom 25%", scrub: true } },
      );

      gsap.from("[data-cta-line]", {
        y: 60,
        opacity: 0,
        stagger: 0.12,
        duration: 1.1,
        ease: "expo.out",
        scrollTrigger: { trigger: cta.current, start: "top 60%" },
      });
    }, el);
    return () => ctx.revert();
  }, []);

  return (
    <div ref={root} className="bg-white">
      <section ref={stage} aria-labelledby="ve-title" className="relative h-[280vh] max-md:h-[220vh]">
        <div className="sticky top-0 h-[100svh] overflow-hidden">
          <h2
            id="ve-title"
            className="absolute inset-x-0 top-[70%] flex -translate-y-1/2 max-md:top-[60%] select-none justify-center whitespace-nowrap text-[clamp(2.4rem,14vw,15rem)] font-semibold leading-none tracking-[-0.06em] text-[#ead2b8]"
            style={{ perspective: "800px" }}
          >
            <span className="sr-only">Video Editing</span>
            {WORD.split("").map((ch, i) => (
              <span key={i} data-letter aria-hidden className="inline-block origin-center">
                {ch}
              </span>
            ))}
          </h2>

          <div className="absolute inset-x-0 top-[11vh] flex justify-center gap-[0.6vw] px-[8vw] max-md:flex-wrap max-md:gap-1.5 max-md:px-[9vw]">
            {reels.map((reel, i) => (
              <div key={reel.src} data-reel className="w-[13.5vw] max-w-[260px] max-md:w-[min(25vw,13svh)]" style={{ transform: "translateY(115vh)" }}>
                <button
                  type="button"
                  data-cursor="Play"
                  aria-label={`Play ${reel.label} video`}
                  onClick={(e) => openLightbox(reels, i, e.currentTarget)}
                  className="relative block w-full overflow-hidden rounded-[10px] bg-black shadow-[0_24px_50px_rgba(0,0,0,0.2)]"
                >
                  <Media video={reel.preview} src={reel.src} alt={`${reel.label} reel`} ratio="3/5" kind="video" className="!bg-black" sizes="360px" />
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section ref={cta} aria-labelledby="cta-title" className="flex min-h-[110svh] flex-col items-center justify-center px-5 py-24 text-center">
        <h2 id="cta-title" className="text-[clamp(2.8rem,6.6vw,6.6rem)] font-semibold leading-[0.95] tracking-[-0.045em] text-cream">
          {personal.contact.heading.map((l) => (
            <span key={l} data-cta-line className="block">
              {l}
            </span>
          ))}
        </h2>
        <p data-cta-line className="mt-7 max-w-xl text-[clamp(1.05rem,1.55vw,1.45rem)] leading-snug text-cream/85">
          {personal.contact.subheading}
          <br className="max-sm:hidden" /> Tell me about your shoot, campaign, brand or store.
        </p>
        <div data-cta-line>
          <Link
            href="/contact"
            className="group mt-8 inline-flex h-12 items-center gap-3 rounded-full bg-cream px-6 text-[19px] text-bordo transition-colors hover:bg-black hover:text-cream"
          >
            Let&apos;s Connect
            <ArrowUpRight className="h-5 w-5 transition-transform duration-300 group-hover:rotate-45" />
          </Link>
        </div>
      </section>
    </div>
  );
}
