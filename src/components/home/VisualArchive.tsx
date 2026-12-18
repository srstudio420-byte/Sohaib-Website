"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import { gsap } from "@/lib/gsap";
import { archiveSections, type ArchiveSection } from "@/data/archive";
import Media from "../ui/Media";
import ArchiveObjectIcon, { objectRatio } from "./ArchiveObjects";

type Item = { kind: "img" | "obj"; x: number; w: number; ratio?: string; speed: number; offset: number };

// Hand-placed layout: x (vw), width (vw), start offset (vh) and speed.
// 8 work images + 4 skill objects per section. Odd sections are mirrored.
const layout: Item[] = [
  { kind: "img", x: 6, w: 12, ratio: "4/5", speed: 1, offset: 5 },
  { kind: "obj", x: 25, w: 11, speed: 1.35, offset: 30 },
  { kind: "img", x: 60, w: 16, ratio: "4/5", speed: 0.95, offset: 20 },
  { kind: "img", x: 84, w: 11, ratio: "1/1", speed: 1.2, offset: 50 },
  { kind: "img", x: 14, w: 14, ratio: "4/5", speed: 1.1, offset: 70 },
  { kind: "obj", x: 76, w: 13, speed: 1.45, offset: 85 },
  { kind: "img", x: 42, w: 12, ratio: "4/5", speed: 1.2, offset: 100 },
  { kind: "img", x: 66, w: 13, ratio: "4/5", speed: 1.05, offset: 130 },
  { kind: "obj", x: 5, w: 12, speed: 1.4, offset: 140 },
  { kind: "img", x: 30, w: 15, ratio: "4/5", speed: 1.15, offset: 160 },
  { kind: "img", x: 80, w: 12, ratio: "4/5", speed: 1.25, offset: 175 },
  { kind: "obj", x: 50, w: 12, speed: 1.5, offset: 195 },
];

/** How far (vh) an item travels over the whole section. */
const TRAVEL = 380;

function ArchiveBlock({ section, index }: { section: ArchiveSection; index: number }) {
  const root = useRef<HTMLElement>(null);
  const mirror = index % 2 === 1;
  const words = section.title.split(" ");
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
        const isObj = item.dataset.kind === "obj";
        const tl = gsap.timeline({
          scrollTrigger: { trigger: el, start: "top top", end: "bottom bottom", scrub: 0.6 },
        });
        tl.fromTo(
          item,
          { y: `${110 + offset}vh`, rotate: isObj ? (mirror ? 14 : -14) : 0 },
          { y: `${110 + offset - TRAVEL * speed}vh`, rotate: isObj ? (mirror ? -10 : 10) : 0, ease: "none", duration: 1 },
          0,
        );
        if (!mobile) {
          tl.fromTo(item, { filter: "blur(8px)" }, { filter: "blur(0px)", duration: 0.12, ease: "none" }, (offset / TRAVEL) * 0.6);
        }
      });
    }, el);
    return () => ctx.revert();
  }, [mirror]);

  return (
    <section
      ref={root}
      aria-labelledby={`va-${section.slug}`}
      className={`relative h-[320vh] ${mirror ? "bg-cream" : "bg-white"}`}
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
        {layout.map((it, i) => {
          const x = mirror ? 100 - it.x - it.w : it.x;
          const src = it.kind === "img" ? section.images[imgIndex++] ?? "" : "";
          return (
            <div
              key={i}
              data-va-item
              data-speed={it.speed}
              data-offset={it.offset}
              data-kind={it.kind}
              className={`absolute top-0 will-change-transform ${it.kind === "obj" ? "z-0 max-md:!w-[26vw]" : "z-10 max-md:!w-[28vw]"}`}
              style={{ left: `${x}vw`, width: `${it.w}vw`, transform: "translateY(120vh)" }}
            >
              {it.kind === "obj" ? (
                section.objectImage ? (
                  <div className="relative aspect-square">
                    <Image
                      src={section.objectImage}
                      alt=""
                      fill
                      sizes="(max-width: 768px) 26vw, 13vw"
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
                  src={src}
                  alt={`${section.title} work ${imgIndex}`}
                  ratio={it.ratio}
                  className="rounded-[8px] shadow-[0_20px_40px_rgba(15,61,58,0.22)]"
                  label={`${section.title} image`}
                  showText={it.w >= 14}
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

/**
 * VISUAL ARCHIVE — six sections (Designing, Videography, Photography, Motion
 * Graphics, Talking Head, AI Videos). In each, the skill name stays pinned
 * while work images and that skill's 3D object drift up at different speeds,
 * sharpening as they cross the centre. Content: src/data/archive.ts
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
