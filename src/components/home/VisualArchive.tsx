"use client";

import Image from "next/image";
import { useEffect, useRef, type CSSProperties } from "react";
import { gsap } from "@/lib/gsap";
import { archiveSections, type ArchiveSection } from "@/data/archive";
import Media from "../ui/Media";
import { openLightbox } from "../fx/Lightbox";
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
// The title rests alone at the start, and every item has left before the section unpins.
const HOLD_START = 0.02;
const HOLD_END = 0.1;
const MAX_TALL = 62; // tallest a poster gets on desktop (% of screen height), so two in a lane never meet

const allItems: Item[] = Array.from({ length: STEPS }, (_, i) => {
  const obj = OBJ_AT.has(i);
  return {
    kind: obj ? "obj" : "img",
    lane: LANE_ORDER[i % LANE_ORDER.length],
    nudge: [-1, 0.5, -0.5, 1, 0, -1, 0.5, -0.5][i % 8], // small sideways offset so lanes don't look rigid
    w: obj ? 8 : [20, 18, 21, 19, 20, 21, 18][i % 7],
  };
});

/** Fewer than 16 works: use only as many poster slots. No work yet: all slots, as placeholders. */
function itemsFor(works: number) {
  let img = 0;
  return allItems.filter((it) => it.kind === "obj" || !works || img++ < works);
}

function ArchiveBlock({ section, index }: { section: ArchiveSection; index: number }) {
  const root = useRef<HTMLElement>(null);
  const frame = useRef<HTMLDivElement>(null);
  const count = useRef<HTMLSpanElement>(null);
  const mirror = index % 2 === 1;
  const items = itemsFor(section.images.length);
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
        scrollTrigger: { trigger: el, start: "top top", end: "bottom bottom", scrub: 0.3, invalidateOnRefresh: true },
      });
      const nodes = gsap.utils.toArray<HTMLElement>("[data-va-item]");
      const gap = (1 - HOLD_START - HOLD_END - ON_SCREEN) / (nodes.length - 1);
      nodes.forEach((item, i) => {
        const isObj = item.dataset.kind === "obj";
        tl.fromTo(
          item,
          { y: () => window.innerHeight + 60, rotate: isObj ? (mirror ? 12 : -12) : 0 },
          { y: () => -item.offsetHeight - 20, rotate: isObj ? (mirror ? -8 : 8) : 0, ease: "none", duration: ON_SCREEN },
          HOLD_START + i * gap,
        );
      });
      tl.set({}, {}, 1); // timeline always spans the whole pinned scroll
    }, el);

    /* AUTOFOCUS — camera brackets jump to the poster nearest the centre (or
       under the cursor) and tighten around it. Posters also tip back with
       scroll speed and settle when you stop. */
    const af = frame.current;
    const shots = [...el.querySelectorAll<HTMLElement>('[data-va-item][data-kind="img"]')];
    // x/y/w/h = how far the brackets still are from their poster
    const s = { x: 0, y: 0, w: 0, h: 0, pad: 46, tip: 0 };
    let target = -1;
    let hovered = -1;
    let lastY = window.scrollY;
    const tick = () => {
      if (!af) return;
      const vh = window.innerHeight;
      const cx = window.innerWidth / 2;
      const speed = window.scrollY - lastY;
      lastY = window.scrollY;
      s.tip += (gsap.utils.clamp(-16, 16, speed * 0.35) - s.tip) * 0.12;
      const rects = shots.map((n) => n.getBoundingClientRect());
      const dist = (i: number) => {
        const r = rects[i];
        const my = r.top + r.height / 2;
        return my < vh * 0.12 || my > vh * 0.92 ? Infinity : Math.hypot((r.left + r.width / 2 - cx) * 0.6, my - vh / 2);
      };
      let best = -1;
      rects.forEach((_, i) => {
        const d = dist(i);
        if (d < Infinity && (best < 0 || d < dist(best))) best = i;
      });
      // Stay on the current poster until another is clearly closer.
      if (best >= 0 && target >= 0 && dist(target) < dist(best) * 1.25) best = target;
      if (hovered >= 0 && rects[hovered].bottom > 0) best = hovered;
      if (best !== target) {
        if (target >= 0 && best >= 0) {
          const a = rects[target];
          const b = rects[best];
          Object.assign(s, { x: s.x + a.left - b.left, y: s.y + a.top - b.top, w: s.w + a.width - b.width, h: s.h + a.height - b.height });
        } else Object.assign(s, { x: 0, y: 0, w: 0, h: 0 });
        target = best;
        s.pad = 46;
        if (best >= 0 && count.current) count.current.textContent = String(best + 1).padStart(2, "0");
      }
      af.style.opacity = target < 0 ? "0" : "1";
      shots.forEach((n, i) => {
        const inner = n.firstElementChild as HTMLElement;
        if (rects[i].bottom < -60 || rects[i].top > vh + 100) return;
        inner.style.transform = `perspective(900px) rotateX(${s.tip.toFixed(2)}deg)`;
      });
      if (target < 0) return;
      const r = rects[target];
      const keep = Math.exp(-gsap.ticker.deltaRatio(60) * 0.16);
      s.x *= keep;
      s.y *= keep;
      s.w *= keep;
      s.h *= keep;
      s.pad = 9 + (s.pad - 9) * keep;
      af.style.transform = `translate3d(${r.left + s.x - s.pad}px, ${r.top + s.y - s.pad}px, 0)`;
      af.style.width = `${r.width + s.w + s.pad * 2}px`;
      af.style.height = `${r.height + s.h + s.pad * 2}px`;
    };
    // Only runs while this section is on screen.
    const io = new IntersectionObserver(([e]) => {
      gsap.ticker.remove(tick);
      lastY = window.scrollY;
      if (e.isIntersecting) gsap.ticker.add(tick);
    });
    io.observe(el);
    const over = (e: PointerEvent) => {
      const n = (e.target as HTMLElement).closest<HTMLElement>('[data-va-item][data-kind="img"]');
      hovered = n && e.pointerType === "mouse" ? shots.indexOf(n) : -1;
    };
    el.addEventListener("pointerover", over);
    return () => {
      io.disconnect();
      gsap.ticker.remove(tick);
      el.removeEventListener("pointerover", over);
      ctx.revert();
    };
  }, [mirror]);

  return (
    <section
      ref={root}
      aria-labelledby={`va-${section.slug}`}
      className={`relative h-[520vh] ${mirror ? "bg-linen" : "bg-white"}`}
    >
      <div className="sticky top-0 h-[100svh] overflow-hidden">
        <div data-va-title className="absolute inset-0 flex flex-col items-center justify-center text-center">
          <p className={`mb-4 text-[12px] uppercase tracking-[0.3em] md:text-[13px] ${mirror ? "text-bordo/60" : "text-bordo/50"}`}>
            Visual Archive · {String(index + 1).padStart(2, "0")} / {String(archiveSections.length).padStart(2, "0")}
          </p>
          <h2
            id={`va-${section.slug}`}
            className={`text-[clamp(3.4rem,12vw,12rem)] font-semibold leading-[0.92] tracking-[-0.05em] text-cloud`}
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
          const n = imgIndex;
          const img = it.kind === "img" ? section.images[imgIndex++] : undefined;
          return (
            <div
              key={i}
              data-va-item
              data-kind={it.kind}
              data-cursor={img ? (img.video ? "Play" : "View") : undefined}
              onClick={img ? (e) => openLightbox(section.images, n, e.currentTarget) : undefined}
              className={`absolute top-0 left-[var(--x)] w-[var(--w)] will-change-transform max-md:left-[var(--mx)] max-md:w-[var(--mw)] ${it.kind === "obj" ? "z-0" : "z-10"}`}
              style={
                {
                  "--x": `calc(${lane + it.nudge}vw - var(--w) / 2)`,
                  "--w": img ? `min(${it.w}vw, ${((MAX_TALL * img.w) / img.h).toFixed(1)}svh)` : `${it.w}vw`,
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
                  video={img?.preview}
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
        <div ref={frame} aria-hidden className="pointer-events-none absolute left-0 top-0 z-20 opacity-0 transition-opacity duration-300">
          {["left-0 top-0 border-l-2 border-t-2", "right-0 top-0 border-r-2 border-t-2", "bottom-0 left-0 border-b-2 border-l-2", "bottom-0 right-0 border-b-2 border-r-2"].map((c) => (
            <span key={c} className={`absolute h-5 w-5 border-accent md:h-7 md:w-7 ${c}`} />
          ))}
          <span className="absolute left-0 top-full mt-2 text-[12px] font-medium tabular-nums text-bordo max-md:hidden">
            <span ref={count}>01</span> / {items.filter((it) => it.kind === "img").length}
          </span>
        </div>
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
