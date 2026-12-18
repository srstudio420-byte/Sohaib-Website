"use client";

import Image from "next/image";
import { useEffect, useRef, type CSSProperties } from "react";
import { gsap } from "@/lib/gsap";
import { archiveSections, type ArchiveSection } from "@/data/archive";
import Media from "../ui/Media";
import ArchiveObjectIcon, { objectRatio } from "./ArchiveObjects";

/*
 * LAYOUT — a steady stream, one item at a time per lane, so posters never
 * sit on top of each other. Desktop has 4 lanes, mobile 2. Every item rises
 * from below the screen to above it; nothing shows before the section pins.
 */
type Item = { kind: "img" | "obj"; lane: number; nudge: number; w: number };

const LANES = [14, 38, 62, 86]; // desktop lane centres (vw)
const MOBILE_LANES = [27, 73]; // mobile lane centres (vw)
const LANE_ORDER = [0, 2, 1, 3, 2, 0, 3, 1]; // never the same lane twice in a row
const OBJ_AT = new Set([2, 7, 11, 15, 19]); // which steps are the 3D object
const STEPS = 21; // 16 posters + 5 objects
const ON_SCREEN = 0.24; // share of the scroll each item spends crossing the screen

const items: Item[] = Array.from({ length: STEPS }, (_, i) => {
  const obj = OBJ_AT.has(i);
  return {
    kind: obj ? "obj" : "img",
    lane: LANE_ORDER[i % LANE_ORDER.length],
    nudge: [-1, 0.5, -0.5, 1, 0, -1, 0.5, -0.5][i % 8], // small sideways offset so lanes don't look rigid
    w: obj ? 8 : [20, 18, 21, 19, 20, 21, 18][i % 7],
  };
});

function ArchiveBlock({ section, index }: { section: ArchiveSection; index: number }) {
  const root = useRef<HTMLElement>(null);
  const mirror = index % 2 === 1;
  const words = section.title.split(" ");
  let imgIndex = 0;

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        "[data-va-title]",
        { opacity: 0, filter: "blur(14px)", scale: 0.92 },
        { opacity: 1, filter: "blur(0px)", scale: 1, ease: "none", scrollTrigger: { trigger: el, start: "top 70%", end: "top top", scrub: 0.5 } },
      );
      const tl = gsap.timeline({
        scrollTrigger: { trigger: el, start: "top top", end: "bottom bottom", scrub: 0.6, invalidateOnRefresh: true },
      });
      const nodes = gsap.utils.toArray<HTMLElement>("[data-va-item]");
      const gap = (1 - ON_SCREEN) / (nodes.length - 1);
      nodes.forEach((item, i) => {
        const isObj = item.dataset.kind === "obj";
        tl.fromTo(
          item,
          { y: () => window.innerHeight + 60, rotate: isObj ? (mirror ? 12 : -12) : 0 },
          { y: () => -item.offsetHeight - 20, rotate: isObj ? (mirror ? -8 : 8) : 0, ease: "none", duration: ON_SCREEN },
          i * gap,
        );
      });
      tl.set({}, {}, 1); // timeline always spans the whole pinned scroll
    }, el);
    return () => ctx.revert();
  }, [mirror]);

  return (
    <section
      ref={root}
      aria-labelledby={`va-${section.slug}`}
      className={`relative h-[520vh] ${mirror ? "bg-cream" : "bg-white"}`}
    >
      <div className="sticky top-0 h-[100svh] overflow-hidden">
        <div data-va-title className="absolute inset-0 flex flex-col items-center justify-center text-center">
          <p className={`mb-4 text-[12px] uppercase tracking-[0.3em] md:text-[13px] ${mirror ? "text-bordo/60" : "text-bordo/50"}`}>
            Visual Archive · {String(index + 1).padStart(2, "0")} / {String(archiveSections.length).padStart(2, "0")}
          </p>
          <h2
            id={`va-${section.slug}`}
            className={`text-[clamp(3.4rem,12vw,12rem)] font-semibold leading-[0.92] tracking-[-0.05em] ${mirror ? "text-[#ecc9a6]" : "text-cloud"}`}
          >
            {words.map((w, i) => (
              <span key={i} className="block">
                {w}
              </span>
            ))}
          </h2>
        </div>
        {items.map((it, i) => {
          const lane = mirror ? 100 - LANES[it.lane] : LANES[it.lane];
          const mLane = MOBILE_LANES[(mirror ? i + 1 : i) % 2];
          const mw = it.kind === "obj" ? 20 : 44;
          const img = it.kind === "img" ? section.images[imgIndex++] : undefined;
          return (
            <div
              key={i}
              data-va-item
              data-kind={it.kind}
              className={`absolute top-0 left-[var(--x)] w-[var(--w)] will-change-transform max-md:left-[var(--mx)] max-md:w-[var(--mw)] ${it.kind === "obj" ? "z-0" : "z-10"}`}
              style={
                {
                  "--x": `${lane + it.nudge - it.w / 2}vw`,
                  "--w": `${it.w}vw`,
                  "--mx": `${mLane - mw / 2}vw`,
                  "--mw": `${mw}vw`,
                  transform: "translateY(110vh)",
                } as CSSProperties
              }
            >
              {it.kind === "obj" ? (
                section.objectImage ? (
                  <div className="relative aspect-square">
                    <Image
                      src={section.objectImage}
                      alt=""
                      fill
                      sizes="(max-width: 768px) 20vw, 8vw"
                      className="object-contain drop-shadow-[0_24px_28px_rgba(15,61,58,0.3)]"
                    />
                  </div>
                ) : (
                  <div style={{ aspectRatio: objectRatio[section.object] }}>
                    <ArchiveObjectIcon type={section.object} />
                  </div>
                )
              ) : (
                <Media
                  src={img?.src ?? ""}
                  alt={`${section.title} work ${imgIndex}`}
                  ratio={img ? `${img.w}/${img.h}` : "4/5"}
                  className="rounded-[8px] shadow-[0_20px_40px_rgba(15,61,58,0.22)]"
                  label={`${section.title} image`}
                  showText
                  sizes="(max-width: 768px) 44vw, 22vw"
                />
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}

/**
 * VISUAL ARCHIVE — six sections (Designing, Videography, Photography, Motion
 * Graphics, Talking Head, AI Videos). In each, the skill name stays pinned
 * while work images and that skill's 3D object rise past it in a steady
 * stream, one per lane, so no poster covers another. Content: src/data/archive.ts
 */
export default function VisualArchive() {
  return (
    <>
      {archiveSections.map((s, i) => (
        <ArchiveBlock key={s.slug} section={s} index={i} />
      ))}
    </>
  );
}
