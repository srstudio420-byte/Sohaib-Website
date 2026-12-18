"use client";

import { useEffect, useRef } from "react";
import { gsap } from "@/lib/gsap";
import { visualArchive } from "@/data/personal";
import Media from "../ui/Media";

/** Glossy 3D-style folder icon (pure SVG, no image needed). */
function Folder({ id }: { id: number }) {
  return (
    <svg viewBox="0 0 120 92" className="h-full w-full drop-shadow-[0_18px_22px_rgba(0,60,200,0.28)]" aria-hidden>
      <defs>
        <linearGradient id={`fb-${id}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#1546d8" />
          <stop offset="1" stopColor="#0a2a9e" />
        </linearGradient>
        <linearGradient id={`ff-${id}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#2f7bff" />
          <stop offset="0.6" stopColor="#58b6ff" />
          <stop offset="1" stopColor="#c9ecff" />
        </linearGradient>
        <linearGradient id={`fs-${id}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#fff" stopOpacity="0.55" />
          <stop offset="1" stopColor="#fff" stopOpacity="0" />
        </linearGradient>
      </defs>
      <path d="M8 10c0-4 3-7 7-7h26c3 0 5 1 7 3l6 6h50c4 0 7 3 7 7v58c0 4-3 7-7 7H15c-4 0-7-3-7-7z" fill={`url(#fb-${id})`} />
      <path d="M4 32c0-4 3-7 7-7h98c4 0 7 3 7 7l-4 46c0 4-3 7-7 7H15c-4 0-7-3-7-7z" fill={`url(#ff-${id})`} />
      <path d="M8 30h104c2 0 3 1 3 3l-1 8H6l-1-8c0-2 1-3 3-3z" fill={`url(#fs-${id})`} />
    </svg>
  );
}

type Item = { kind: "img" | "folder"; x: number; w: number; ratio: string; speed: number; offset: number };

// Hand-placed layout: x (vw), width (vw), start offset (vh) and speed.
const layout: Item[] = [
  { kind: "img", x: 6, w: 10, ratio: "4/5", speed: 1, offset: 10 },
  { kind: "folder", x: 24, w: 6, ratio: "1/1", speed: 1.35, offset: 40 },
  { kind: "img", x: 15, w: 13, ratio: "4/5", speed: 1.1, offset: 55 },
  { kind: "img", x: 58, w: 17, ratio: "4/5", speed: 0.9, offset: 30 },
  { kind: "folder", x: 86, w: 9, ratio: "1/1", speed: 1.5, offset: 15 },
  { kind: "img", x: 40, w: 11, ratio: "4/5", speed: 1.25, offset: 85 },
  { kind: "img", x: 74, w: 13, ratio: "4/5", speed: 1.05, offset: 95 },
  { kind: "img", x: 4, w: 12, ratio: "1/1", speed: 0.95, offset: 130 },
  { kind: "folder", x: 30, w: 7, ratio: "1/1", speed: 1.4, offset: 120 },
  { kind: "img", x: 46, w: 15, ratio: "4/5", speed: 1.15, offset: 150 },
  { kind: "img", x: 80, w: 11, ratio: "4/5", speed: 1.3, offset: 160 },
  { kind: "img", x: 20, w: 9, ratio: "4/5", speed: 1, offset: 190 },
  { kind: "folder", x: 66, w: 8, ratio: "1/1", speed: 1.45, offset: 200 },
  { kind: "img", x: 34, w: 13, ratio: "4/5", speed: 0.9, offset: 220 },
  { kind: "img", x: 62, w: 10, ratio: "4/5", speed: 1.2, offset: 245 },
  { kind: "img", x: 8, w: 14, ratio: "4/5", speed: 1.1, offset: 260 },
  { kind: "folder", x: 90, w: 7, ratio: "1/1", speed: 1.35, offset: 270 },
  { kind: "img", x: 78, w: 12, ratio: "4/5", speed: 1, offset: 290 },
];

/**
 * VISUAL ARCHIVE — "Visual Archive" stays pinned in light grey while your work
 * and glossy folders drift up past it at different speeds, sharpening as they
 * cross the centre (depth-of-field blur at the edges).
 */
export default function VisualArchive() {
  const root = useRef<HTMLElement>(null);
  let imgIndex = 0;

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const mobile = window.matchMedia("(max-width: 767px)").matches;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        "[data-va-title]",
        { opacity: 0, filter: "blur(14px)", scale: 0.92 },
        { opacity: 1, filter: "blur(0px)", scale: 1, ease: "none", scrollTrigger: { trigger: el, start: "top 70%", end: "top top", scrub: 0.5 } },
      );
      gsap.utils.toArray<HTMLElement>("[data-va-item]").forEach((item) => {
        const speed = Number(item.dataset.speed);
        const offset = Number(item.dataset.offset);
        const tl = gsap.timeline({
          scrollTrigger: { trigger: el, start: "top top", end: "bottom bottom", scrub: 0.6 },
        });
        tl.fromTo(
          item,
          { y: `${110 + offset}vh`, rotate: item.dataset.kind === "folder" ? -18 : 0 },
          { y: `${110 + offset - 440 * speed}vh`, rotate: item.dataset.kind === "folder" ? 14 : 0, ease: "none", duration: 1 },
          0,
        );
        if (!mobile) {
          tl.fromTo(item, { filter: "blur(8px)" }, { filter: "blur(0px)", duration: 0.12, ease: "none" }, (offset / 440) * 0.6);
        }
      });
    }, el);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={root} aria-labelledby="va-title" className="relative h-[460vh] bg-white">
      <div className="sticky top-0 h-[100svh] overflow-hidden">
        <h2
          id="va-title"
          data-va-title
          className="absolute inset-0 flex items-center justify-center text-center text-[clamp(3.6rem,13vw,13rem)] font-semibold leading-[0.95] tracking-[-0.05em] text-cloud"
        >
          Visual
          <br />
          Archive
        </h2>
        {layout.map((it, i) => {
          const src = it.kind === "img" ? visualArchive[imgIndex++] ?? "" : "";
          return (
            <div
              key={i}
              data-va-item
              data-speed={it.speed}
              data-offset={it.offset}
              data-kind={it.kind}
              className="absolute top-0 will-change-transform max-md:!w-[28vw]"
              style={{ left: `${it.x}vw`, width: `${it.w}vw`, transform: "translateY(120vh)" }}
            >
              {it.kind === "folder" ? (
                <div className="aspect-[120/92]">
                  <Folder id={i} />
                </div>
              ) : (
                <Media
                  src={src}
                  alt={`Archive work ${i + 1}`}
                  ratio={it.ratio}
                  className="rounded-[8px] shadow-[0_20px_40px_rgba(0,0,0,0.18)]"
                  label="Archive image"
                  showText={it.w >= 13}
                  sizes="20vw"
                />
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}
