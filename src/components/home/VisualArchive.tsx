"use client";

import Image from "next/image";
import { useEffect, useRef, type CSSProperties } from "react";
import { gsap } from "@/lib/gsap";
import { archiveSections, type ArchiveSection } from "@/data/archive";
import Media from "../ui/Media";
import ArchiveObjectIcon, { objectRatio } from "./ArchiveObjects";

type Item = { kind: "img" | "obj"; x: number; w: number; mx: number; mw: number; ratio?: string; speed: number; offset: number };

// Hand-placed layout: x / w = desktop left + width (vw), mx / mw = mobile,
// start offset (vh) and speed. Mobile values keep every poster fully on screen.
const layout: Item[] = [
  { kind: "img", x: 4, w: 19, mx: 4, mw: 44, ratio: "4/5", speed: 1, offset: 5 },
  { kind: "obj", x: 28, w: 7, mx: 56, mw: 16, speed: 1.35, offset: 40 },
  { kind: "img", x: 56, w: 22, mx: 52, mw: 44, ratio: "4/5", speed: 0.95, offset: 25 },
  { kind: "img", x: 81, w: 16, mx: 4, mw: 40, ratio: "1/1", speed: 1.2, offset: 65 },
  { kind: "img", x: 10, w: 20, mx: 52, mw: 44, ratio: "4/5", speed: 1.1, offset: 90 },
  { kind: "obj", x: 86, w: 7, mx: 10, mw: 16, speed: 1.45, offset: 110 },
  { kind: "img", x: 40, w: 19, mx: 4, mw: 44, ratio: "4/5", speed: 1.2, offset: 125 },
  { kind: "img", x: 68, w: 20, mx: 52, mw: 44, ratio: "4/5", speed: 1.05, offset: 165 },
  { kind: "obj", x: 6, w: 7, mx: 78, mw: 16, speed: 1.4, offset: 175 },
  { kind: "img", x: 22, w: 21, mx: 4, mw: 44, ratio: "4/5", speed: 1.15, offset: 200 },
  { kind: "img", x: 76, w: 19, mx: 52, mw: 44, ratio: "4/5", speed: 1.25, offset: 220 },
  { kind: "obj", x: 52, w: 7, mx: 40, mw: 16, speed: 1.5, offset: 245 },
];

/** How far (vh) an item travels over the whole section. */
const TRAVEL = 480;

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
      className={`relative h-[400vh] ${mirror ? "bg-cream" : "bg-white"}`}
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
          const mx = mirror ? 100 - it.mx - it.mw : it.mx;
          const src = it.kind === "img" ? section.images[imgIndex++] ?? "" : "";
          return (
            <div
              key={i}
              data-va-item
              data-speed={it.speed}
              data-offset={it.offset}
              data-kind={it.kind}
              className={`absolute top-0 left-[var(--x)] w-[var(--w)] will-change-transform max-md:left-[var(--mx)] max-md:w-[var(--mw)] ${it.kind === "obj" ? "z-0" : "z-10"}`}
              style={{ "--x": `${x}vw`, "--w": `${it.w}vw`, "--mx": `${mx}vw`, "--mw": `${it.mw}vw`, transform: "translateY(120vh)" } as CSSProperties}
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
