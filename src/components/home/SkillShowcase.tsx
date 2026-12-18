"use client";

/**
 * SKILL SHOWCASE — animated card arc (scatter → line → circle → arc).
 * Adapted from the IntroAnimation reference component:
 *  - restyled to the monochrome system
 *  - images come from src/data/skills.ts (media.showcase), with placeholders
 *  - it NEVER captures the page scroll: the arc is shuffled by normal page
 *    scrolling (scroll progress of this panel), by dragging, by the arrow
 *    buttons and by subtle mouse parallax.
 */

import Image from "next/image";
import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import {
  motion,
  useMotionValue,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import type { Skill } from "@/data/skills";
import { pad } from "@/lib/utils";

export type AnimationPhase = "scatter" | "line" | "circle" | "arc";

const CARD_W = 60;
const CARD_H = 85;
const lerp = (a: number, b: number, t: number) => a * (1 - t) + b * t;

// Deterministic pseudo-random so server and client agree.
const rand = (seed: number) => {
  const x = Math.sin(seed * 9301 + 49297) * 233280;
  return x - Math.floor(x);
};

interface Target {
  x: number;
  y: number;
  rotation: number;
  scale: number;
  opacity: number;
}

function FlipCard({
  src,
  index,
  skill,
  target,
  instant,
}: {
  src?: string;
  index: number;
  skill: Skill;
  target: Target;
  instant: boolean;
}) {
  return (
    <motion.div
      animate={{ x: target.x, y: target.y, rotate: target.rotation, scale: target.scale, opacity: target.opacity }}
      transition={instant ? { duration: 0 } : { type: "spring", stiffness: 40, damping: 15 }}
      style={{ position: "absolute", width: CARD_W, height: CARD_H, transformStyle: "preserve-3d", perspective: "1000px" }}
      className="group"
    >
      <Link
        href={`/skills/${skill.slug}#gallery`}
        aria-label={`${skill.title} work ${pad(index + 1)}`}
        tabIndex={-1}
        className="block h-full w-full"
        draggable={false}
      >
        <motion.div
          className="relative h-full w-full"
          style={{ transformStyle: "preserve-3d" }}
          transition={{ duration: 0.6, type: "spring", stiffness: 260, damping: 20 }}
          whileHover={{ rotateY: 180 }}
        >
          {/* Front */}
          <div
            className="absolute inset-0 overflow-hidden rounded-[6px] border border-graphite bg-coal shadow-[0_10px_30px_rgba(0,0,0,0.6)]"
            style={{ backfaceVisibility: "hidden" }}
          >
            {src ? (
              <Image src={src} alt={`${skill.title} work ${index + 1}`} fill sizes="120px" className="object-cover grayscale-0" draggable={false} />
            ) : (
              <>
                <div className="grain absolute inset-0 opacity-[0.1]" />
                <div
                  className="absolute inset-0"
                  style={{
                    background: `linear-gradient(${140 + index * 17}deg, #2a2a2a 0%, #141414 55%, #0a0a0a 100%)`,
                  }}
                />
                <span className="absolute left-1 top-1 font-display text-[7px] tracking-widest text-mist">{pad(index + 1)}</span>
                <span className="absolute inset-x-1 bottom-1 truncate font-display text-[5px] uppercase tracking-[0.2em] text-ash">
                  Add image
                </span>
              </>
            )}
            <div className="absolute inset-0 bg-black/10 transition-colors group-hover:bg-transparent" />
          </div>
          {/* Back */}
          <div
            className="absolute inset-0 flex items-center justify-center overflow-hidden rounded-[6px] border border-ash bg-black"
            style={{ backfaceVisibility: "hidden", transform: "rotateY(180deg)" }}
          >
            <div className="text-center">
              <p className="mb-0.5 font-display text-[6px] uppercase tracking-[0.25em] text-mist">View</p>
              <p className="text-[9px] font-medium text-white">Details</p>
            </div>
          </div>
        </motion.div>
      </Link>
    </motion.div>
  );
}

export default function SkillShowcase({ skill }: { skill: Skill }) {
  const reduce = useReducedMotion() ?? false;
  const containerRef = useRef<HTMLDivElement>(null);
  const [size, setSize] = useState({ width: 0, height: 0 });
  const [phase, setPhase] = useState<AnimationPhase>(reduce ? "arc" : "scatter");
  const [started, setStarted] = useState(false);

  const isMobile = size.width > 0 && size.width < 640;
  const total = isMobile ? 10 : 14;

  // --- size ---
  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const ro = new ResizeObserver(([e]) => setSize({ width: e.contentRect.width, height: e.contentRect.height }));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  // --- start the intro only once the panel is visible ---
  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => e.isIntersecting && setStarted(true), { threshold: 0.25 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!started || reduce) return;
    const t1 = setTimeout(() => setPhase("line"), 250);
    const t2 = setTimeout(() => setPhase("circle"), 1250);
    const t3 = setTimeout(() => setPhase("arc"), 2400);
    return () => [t1, t2, t3].forEach(clearTimeout);
  }, [started, reduce]);

  // --- morph circle → arc (automatic, no scroll hijack) ---
  const morphTarget = useMotionValue(reduce ? 1 : 0);
  const morph = useSpring(morphTarget, { stiffness: 40, damping: 20 });
  useEffect(() => {
    morphTarget.set(phase === "arc" ? 1 : 0);
    if (reduce) morph.jump(phase === "arc" ? 1 : 0);
  }, [phase, morphTarget, morph, reduce]);

  // --- shuffle: normal page scroll + drag + buttons ---
  const { scrollYProgress } = useScroll({ target: containerRef, offset: ["start end", "end start"] });
  const scrollShift = useTransform(scrollYProgress, [0.2, 0.8], [0.15, 0.85], { clamp: true });
  const manual = useMotionValue(0); // added by drag / arrows, in "progress" units
  const shuffle = useSpring(useTransform(() => scrollShift.get() + manual.get()), { stiffness: 40, damping: 20 });

  // --- mouse parallax ---
  const mouseX = useMotionValue(0);
  const smoothMouseX = useSpring(mouseX, { stiffness: 30, damping: 20 });

  const [morphValue, setMorphValue] = useState(reduce ? 1 : 0);
  const [shuffleValue, setShuffleValue] = useState(0.15);
  const [parallax, setParallax] = useState(0);
  useMotionValueEvent(morph, "change", setMorphValue);
  useMotionValueEvent(shuffle, "change", setShuffleValue);
  useMotionValueEvent(smoothMouseX, "change", setParallax);

  const step = (dir: 1 | -1) => manual.set(Math.max(-0.3, Math.min(0.3, manual.get() + dir * (1 / total))));

  // drag to shuffle
  const drag = useRef<{ x: number; m: number } | null>(null);
  const onPointerDown = (e: React.PointerEvent) => {
    drag.current = { x: e.clientX, m: manual.get() };
  };
  const onPointerMove = (e: React.PointerEvent) => {
    const rect = containerRef.current?.getBoundingClientRect();
    if (rect && e.pointerType === "mouse") mouseX.set(((e.clientX - rect.left) / rect.width) * 2 - 1);
    if (!drag.current || !rect) return;
    const dx = (e.clientX - drag.current.x) / rect.width;
    manual.set(Math.max(-0.3, Math.min(0.3, drag.current.m - dx * 0.8)));
  };
  const endDrag = () => {
    drag.current = null;
  };

  const scatter = useMemo(
    () =>
      Array.from({ length: 14 }, (_, i) => ({
        x: (rand(i + 1) - 0.5) * 1400,
        y: (rand(i + 50) - 0.5) * 900,
        rotation: (rand(i + 100) - 0.5) * 180,
        scale: 0.6,
        opacity: 0,
      })),
    [],
  );

  const images = skill.media.showcase;
  const contentOpacity = Math.max(0, Math.min(1, (morphValue - 0.75) / 0.25));
  const introOpacity = phase === "circle" ? Math.max(0, 1 - morphValue * 2) : 0;

  return (
    <div
      ref={containerRef}
      className="relative h-[420px] w-full touch-pan-y select-none overflow-hidden border border-graphite bg-black sm:h-[480px] lg:h-[520px]"
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={endDrag}
      onPointerLeave={() => {
        endDrag();
        mouseX.set(0);
      }}
      onPointerCancel={endDrag}
      style={{ perspective: 1000 }}
    >
      <div className="grain pointer-events-none absolute inset-0 opacity-[0.05]" />
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(60%_50%_at_50%_100%,#1f1f1f_0%,transparent_70%)]" />

      {/* Intro text (circle phase) */}
      <div className="pointer-events-none absolute inset-0 z-0 flex flex-col items-center justify-center px-6 text-center">
        <motion.p
          animate={{ opacity: introOpacity, filter: introOpacity > 0 ? "blur(0px)" : "blur(8px)" }}
          transition={{ duration: 0.8 }}
          className="display text-xl text-white sm:text-3xl"
        >
          {skill.tagline}
        </motion.p>
      </div>

      {/* Arc content */}
      <div
        style={{ opacity: contentOpacity, transform: `translateY(${(1 - contentOpacity) * 16}px)` }}
        className="pointer-events-none absolute inset-x-0 top-[9%] z-10 flex flex-col items-center px-6 text-center"
      >
        <p className="eyebrow mb-3">Selected work</p>
        <p className="display text-2xl sm:text-4xl">{skill.title}</p>
        <p className="mt-3 max-w-sm text-[12px] leading-relaxed text-ash sm:text-[13px]">
          {images.length ? "Drag, scroll or use the arrows to browse." : "Showcase slots — add images in src/data/skills.ts. Drag or scroll to browse."}
        </p>
      </div>

      {/* Cards */}
      <div className="absolute inset-0 flex items-center justify-center">
        {size.width > 0 &&
          Array.from({ length: total }).map((_, i) => {
            let target: Target = { x: 0, y: 0, rotation: 0, scale: 1, opacity: 1 };

            if (phase === "scatter") {
              target = scatter[i];
            } else if (phase === "line") {
              const spacing = Math.min(70, (size.width - 40) / total);
              target = { x: i * spacing - (total * spacing) / 2 + spacing / 2, y: 0, rotation: 0, scale: 1, opacity: 1 };
            } else {
              const minDim = Math.min(size.width, size.height);
              const circleRadius = Math.min(minDim * 0.34, 220);
              const ca = (i / total) * 360;
              const cr = (ca * Math.PI) / 180;
              const circle = { x: Math.cos(cr) * circleRadius, y: Math.sin(cr) * circleRadius, rotation: ca + 90 };

              const baseRadius = Math.min(size.width, size.height * 1.5);
              const arcRadius = baseRadius * (isMobile ? 1.4 : 1.1);
              const apexY = size.height * (isMobile ? 0.2 : 0.18);
              const arcCenterY = apexY + arcRadius;
              const spread = isMobile ? 100 : 120;
              const start = -90 - spread / 2;
              const stepA = spread / (total - 1);
              const rotation = -(shuffleValue - 0.5) * spread * 0.8;
              const a = start + i * stepA + rotation;
              const ar = (a * Math.PI) / 180;
              const arc = {
                x: Math.cos(ar) * arcRadius + parallax * 40,
                y: Math.sin(ar) * arcRadius + arcCenterY,
                rotation: a + 90,
                scale: isMobile ? 1.35 : 1.75,
              };

              target = {
                x: lerp(circle.x, arc.x, morphValue),
                y: lerp(circle.y, arc.y, morphValue),
                rotation: lerp(circle.rotation, arc.rotation, morphValue),
                scale: lerp(1, arc.scale, morphValue),
                opacity: 1,
              };
            }

            return <FlipCard key={i} index={i} skill={skill} src={images[i]} target={target} instant={reduce} />;
          })}
      </div>

      {/* Controls */}
      <div
        className="absolute bottom-4 left-4 right-4 z-20 flex items-center justify-between"
        style={{ opacity: contentOpacity }}
      >
        <span className="font-display text-[10px] uppercase tracking-[0.25em] text-ash">
          {pad(Math.round(shuffleValue * (total - 1)) + 1)} / {pad(total)}
        </span>
        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => step(-1)}
            className="grid h-9 w-9 place-items-center rounded-full border border-graphite bg-black/60 transition-colors hover:border-white"
            aria-label="Previous cards"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={() => step(1)}
            className="grid h-9 w-9 place-items-center rounded-full border border-graphite bg-black/60 transition-colors hover:border-white"
            aria-label="Next cards"
          >
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
