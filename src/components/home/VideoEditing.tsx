"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import { Play } from "lucide-react";
import { gsap } from "@/lib/gsap";
import { reels } from "@/data/personal";
import Media from "../ui/Media";

const slots = [
  { cls: "left-[6%] md:left-[10%]", start: 15 },
  { cls: "left-[54%] md:left-[34%]", start: 40 },
  { cls: "left-[8%] md:left-[58%]", start: 65 },
  { cls: "left-[52%] md:left-[78%]", start: 90 },
];

/** Huge "VideoEditing" word stays pinned while vertical reels scroll up over it. */
export default function VideoEditing() {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = root.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>("[data-reel]").forEach((r, i) => {
        gsap.fromTo(
          r,
          { y: `${105 + i * 32}vh`, rotate: i % 2 ? 6 : -6 },
          {
            y: `${-75 + i * 32 - 96}vh`,
            rotate: i % 2 ? -4 : 4,
            ease: "none",
            scrollTrigger: { trigger: el, start: "top top", end: "bottom bottom", scrub: 0.5 },
          },
        );
      });
      gsap.fromTo("[data-word]", { scale: 0.85, opacity: 0 }, { scale: 1, opacity: 1, ease: "power2.out", scrollTrigger: { trigger: el, start: "top 80%", end: "top top", scrub: 0.5 } });
    }, el);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={root} aria-labelledby="ve-title" className="relative h-[300vh] bg-white max-md:h-[260vh]">
      <div className="sticky top-0 flex h-[100svh] items-center justify-center overflow-hidden">
        <h2
          id="ve-title"
          data-word
          className="select-none whitespace-nowrap text-[clamp(2.4rem,15.5vw,17rem)] font-semibold leading-none tracking-[-0.06em] text-cloud"
        >
          VideoEditing
        </h2>

        {reels.map((reel, i) => (
          <div
            key={i}
            data-reel
            className={`absolute top-0 w-[38vw] max-w-[260px] md:w-[16vw] ${slots[i].cls}`}
            style={{ transform: "translateY(110vh)" }}
          >
            <div className="relative overflow-hidden rounded-[18px] shadow-[0_24px_50px_rgba(0,0,0,0.25)]">
              <Media
                video={reel.video}
                src={reel.poster}
                alt={`Edited reel ${i + 1}`}
                label={`Reel ${i + 1}`}
                hint="reels in personal.ts"
                ratio="9/16"
                kind="video"
                sizes="260px"
              />
              {!reel.video && (
                <span className="absolute left-1/2 top-[34%] grid h-12 w-12 -translate-x-1/2 place-items-center rounded-full bg-white/90 text-black">
                  <Play className="ml-0.5 h-5 w-5" />
                </span>
              )}
            </div>
            {reel.link && (
              <Link href={reel.link} target="_blank" rel="noreferrer" className="mt-3 block text-center text-[13px] text-black/60 hover:text-orange">
                Watch on Instagram ↗
              </Link>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}
