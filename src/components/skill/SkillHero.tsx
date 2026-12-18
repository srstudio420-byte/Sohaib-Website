"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import type { Skill } from "@/data/skills";
import Media from "../ui/Media";
import { RevealLines } from "../ui/Reveal";
import ButtonLink from "../ui/Button";

const ease = [0.16, 1, 0.3, 1] as const;

export function splitTagline(t: string): string[] {
  const sentences = t.match(/[^.]+\.?/g)?.map((s) => s.trim()).filter(Boolean) ?? [t];
  if (sentences.length > 1) return sentences;
  const words = t.split(" ");
  const mid = Math.ceil(words.length / 2);
  return [words.slice(0, mid).join(" "), words.slice(mid).join(" ")];
}

const hintFor = (skill: Skill, name: string) => `/public/images/skills/${skill.slug}/${name}`;

/* ---------------------------------------------------------------- visuals */

function Cinematic({ skill }: { skill: Skill }) {
  return (
    <div className="relative">
      <Media
        src={skill.media.hero}
        video={skill.media.heroVideo}
        alt={`${skill.title} showreel`}
        label={`${skill.title} showreel`}
        hint={`${hintFor(skill, "hero.jpg")}  ·  /public/videos/${skill.slug}.mp4`}
        ratio="21/9"
        kind="video"
        priority
        sizes="100vw"
        className="min-h-[280px]"
      />
      <div className="pointer-events-none absolute inset-0 flex flex-col justify-between p-4 font-display text-[10px] uppercase tracking-[0.25em] text-mist md:p-6">
        <div className="flex justify-between">
          <span className="flex items-center gap-2">
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-white" /> Rec
          </span>
          <span>4K · 24 fps</span>
        </div>
        <div className="flex justify-between">
          <TimeCode />
          <span>{skill.title}</span>
        </div>
      </div>
    </div>
  );
}

function TimeCode() {
  const [f, setF] = useState(0);
  const reduce = useReducedMotion();
  useEffect(() => {
    if (reduce) return;
    const id = setInterval(() => setF((v) => v + 1), 1000 / 24);
    return () => clearInterval(id);
  }, [reduce]);
  const p = (n: number) => String(n).padStart(2, "0");
  const s = Math.floor(f / 24);
  return <span>{`${p(Math.floor(s / 3600))}:${p(Math.floor(s / 60) % 60)}:${p(s % 60)}:${p(f % 24)}`}</span>;
}

function Editorial({ skill }: { skill: Skill }) {
  const g = skill.media.gallery;
  return (
    <div className="grid grid-cols-12 items-start gap-3 md:gap-6">
      <Media src={g[0]} alt={`${skill.title} image 1`} label="Editorial image" hint={hintFor(skill, "01.jpg")} ratio="3/4" className="col-span-4 mt-[18%]" showText={false} />
      <Media src={skill.media.hero} alt={`${skill.title} main image`} label={`${skill.title} — lead image`} hint={hintFor(skill, "hero.jpg")} ratio="4/5" className="col-span-5" priority />
      <Media src={g[1]} alt={`${skill.title} image 2`} label="Editorial image" hint={hintFor(skill, "02.jpg")} ratio="1/1" className="col-span-3 mt-[35%]" showText={false} />
    </div>
  );
}

function Mosaic({ skill }: { skill: Skill }) {
  const g = skill.media.gallery;
  const tiles = [
    "col-span-6 row-span-2 md:col-span-5",
    "col-span-3 md:col-span-4",
    "col-span-3",
    "col-span-3 md:col-span-4",
    "col-span-3 md:col-span-3",
  ];
  return (
    <div className="grid h-[52vh] min-h-[360px] grid-cols-12 grid-rows-2 gap-3 md:h-[64vh] md:gap-4">
      {tiles.map((cls, i) => (
        <motion.div
          key={i}
          className={cls}
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.1, delay: 0.3 + i * 0.08, ease }}
        >
          <Media
            src={i === 0 ? skill.media.hero : g[i - 1]}
            alt={`${skill.title} work ${i + 1}`}
            label={i === 0 ? `${skill.title} — key visual` : undefined}
            hint={i === 0 ? hintFor(skill, "hero.jpg") : undefined}
            className="h-full w-full"
            showText={i === 0}
            priority={i === 0}
          />
        </motion.div>
      ))}
    </div>
  );
}

function Browser({ skill }: { skill: Skill }) {
  return (
    <div className="overflow-hidden rounded-xl border border-graphite bg-coal">
      <div className="flex items-center gap-4 border-b border-graphite px-4 py-3">
        <div className="flex gap-1.5">
          {[0, 1, 2].map((i) => (
            <span key={i} className="h-2.5 w-2.5 rounded-full bg-graphite" />
          ))}
        </div>
        <div className="mx-auto w-full max-w-sm truncate rounded-full bg-black px-4 py-1 text-center font-display text-[11px] text-ash">
          yourstore.com
        </div>
      </div>
      <div className="grid gap-px bg-graphite md:grid-cols-[2fr_1fr]">
        <Media src={skill.media.hero} alt="Store homepage design" label="Store homepage" hint={hintFor(skill, "hero.jpg")} ratio="16/10" className="bg-black" priority />
        <div className="hidden grid-rows-2 gap-px md:grid">
          {[0, 1].map((i) => (
            <div key={i} className="flex flex-col bg-black p-4">
              <Media src={skill.media.gallery[i]} alt={`Product ${i + 1}`} className="flex-1" showText={false} />
              <div className="mt-3 flex justify-between text-[11px] text-ash">
                <span>Product name</span>
                <span>Price</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function Phones({ skill }: { skill: Skill }) {
  const g = skill.media.gallery;
  return (
    <div className="flex items-end justify-center gap-3 md:gap-8">
      {[0, 1, 2].map((i) => (
        <motion.div
          key={i}
          initial={{ opacity: 0, y: 60 }}
          animate={{ opacity: 1, y: i === 1 ? 0 : 40 }}
          transition={{ duration: 1.2, delay: 0.3 + i * 0.1, ease }}
          className={`w-[30%] max-w-[260px] rounded-[1.6rem] border border-graphite bg-coal p-1.5 md:rounded-[2.2rem] md:p-2.5 ${i === 1 ? "md:w-[30%]" : "md:w-[26%]"}`}
        >
          <div className="mb-2 flex items-center gap-2 px-2 pt-1 md:px-3">
            <span className="h-4 w-4 rounded-full bg-graphite md:h-5 md:w-5" />
            <span className="flex-1">
              <span className="block h-1.5 w-12 rounded bg-graphite md:w-16" />
              <span className="mt-1 block text-[7px] text-ash md:text-[9px]">Sponsored</span>
            </span>
          </div>
          <Media
            src={i === 1 ? skill.media.hero : g[i]}
            alt={`Ad creative ${i + 1}`}
            label={i === 1 ? "Ad creative" : undefined}
            hint={i === 1 ? hintFor(skill, "hero.jpg") : undefined}
            ratio="9/16"
            className="rounded-[1.1rem] md:rounded-[1.6rem]"
            showText={i === 1}
            priority={i === 1}
          />
          <div className="mx-2 my-2 rounded-full border border-graphite py-1.5 text-center text-[8px] uppercase tracking-widest text-mist md:text-[10px]">
            Shop now
          </div>
        </motion.div>
      ))}
    </div>
  );
}

function Prompt({ skill }: { skill: Skill }) {
  const text = "Describe the scene, the light and the mood…";
  const [n, setN] = useState(0);
  const reduce = useReducedMotion();
  useEffect(() => {
    if (reduce) {
      setN(text.length);
      return;
    }
    const id = setInterval(() => setN((v) => (v >= text.length + 30 ? 0 : v + 1)), 70);
    return () => clearInterval(id);
  }, [reduce]);
  const g = skill.media.gallery;
  return (
    <div className="grid gap-3 md:grid-cols-[1.4fr_1fr] md:gap-4">
      <Media src={skill.media.hero} alt="AI generated visual" label="AI visual" hint={hintFor(skill, "hero.jpg")} ratio="1/1" priority />
      <div className="grid grid-cols-2 gap-3 md:grid-cols-1 md:grid-rows-[1fr_1fr_auto] md:gap-4">
        <Media src={g[0]} alt="AI variation 1" className="aspect-square md:aspect-auto" showText={false} />
        <Media src={g[1]} alt="AI video still" className="aspect-square md:aspect-auto" kind="video" showText={false} />
        <div className="col-span-2 flex items-center gap-3 rounded-full border border-graphite bg-coal px-5 py-4 md:col-span-1">
          <span className="font-display text-[10px] uppercase tracking-[0.25em] text-ash">Prompt</span>
          <span className="truncate text-[13px] text-mist">
            {text.slice(0, Math.min(n, text.length))}
            <span className="ml-0.5 inline-block h-3.5 w-px translate-y-0.5 animate-pulse bg-white" />
          </span>
        </div>
      </div>
    </div>
  );
}

function Compare({ skill }: { skill: Skill }) {
  const [pos, setPos] = useState(50);
  const ref = useRef<HTMLDivElement>(null);
  const dragging = useRef(false);
  const update = (clientX: number) => {
    const r = ref.current?.getBoundingClientRect();
    if (!r) return;
    setPos(Math.max(0, Math.min(100, ((clientX - r.left) / r.width) * 100)));
  };
  return (
    <div
      ref={ref}
      className="relative cursor-ew-resize touch-pan-y select-none overflow-hidden"
      style={{ aspectRatio: "3/2" }}
      onPointerDown={(e) => {
        dragging.current = true;
        update(e.clientX);
      }}
      onPointerMove={(e) => dragging.current && update(e.clientX)}
      onPointerUp={() => (dragging.current = false)}
      onPointerLeave={() => (dragging.current = false)}
    >
      <div className="absolute inset-0">
        <Media src={skill.media.gallery[0]} alt="Before editing" label="Before" hint={hintFor(skill, "gallery/01.jpg")} className="h-full w-full" />
      </div>
      <div className="absolute inset-0 bg-[#262626]" style={{ clipPath: `inset(0 0 0 ${pos}%)` }}>
        <Media src={skill.media.hero} alt="After editing" label="After" hint={hintFor(skill, "hero.jpg")} className="h-full w-full opacity-80" priority />
      </div>
      <div className="absolute inset-y-0 w-px bg-white" style={{ left: `${pos}%` }}>
        <span className="absolute left-1/2 top-1/2 grid h-12 w-12 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-white font-display text-[11px] text-black">
          ⟷
        </span>
      </div>
      <span className="absolute left-4 top-4 font-display text-[10px] uppercase tracking-[0.25em] text-mist">Before</span>
      <span className="absolute right-4 top-4 font-display text-[10px] uppercase tracking-[0.25em] text-mist">After</span>
      <input
        type="range"
        min={0}
        max={100}
        value={pos}
        onChange={(e) => setPos(Number(e.target.value))}
        aria-label="Before and after comparison"
        className="sr-only"
      />
    </div>
  );
}

function Frames({ skill }: { skill: Skill }) {
  const clips = [18, 9, 14, 6, 22, 11, 8, 12];
  return (
    <div>
      <Media
        src={skill.media.hero}
        video={skill.media.heroVideo}
        alt={`${skill.title} preview`}
        label="Video preview"
        hint={`/public/videos/${skill.slug}.mp4`}
        ratio="16/9"
        kind="video"
        priority
        sizes="100vw"
      />
      <div className="mt-3 border border-graphite bg-coal p-3">
        <div className="mb-2 flex justify-between font-display text-[9px] uppercase tracking-[0.25em] text-ash">
          <span>V1 · Timeline</span>
          <span>00:01:00:00</span>
        </div>
        <div className="relative flex h-10 gap-[3px] overflow-hidden">
          {clips.map((w, i) => (
            <span key={i} className={`h-full rounded-[3px] ${i % 2 ? "bg-graphite" : "bg-[#262626]"}`} style={{ flex: w }} />
          ))}
          <motion.span
            className="absolute inset-y-0 w-px bg-white"
            initial={{ left: "0%" }}
            animate={{ left: "100%" }}
            transition={{ duration: 12, repeat: Infinity, ease: "linear" }}
          />
        </div>
        <div className="mt-[3px] flex h-5 gap-[3px]">
          {[30, 14, 40, 16].map((w, i) => (
            <span key={i} className="h-full rounded-[3px] bg-black" style={{ flex: w }} />
          ))}
        </div>
      </div>
    </div>
  );
}

function MotionStage({ skill }: { skill: Skill }) {
  return (
    <div className="relative">
      <Media
        src={skill.media.hero}
        video={skill.media.heroVideo}
        alt={`${skill.title} reel`}
        label="Motion reel"
        hint={`/public/videos/${skill.slug}.mp4`}
        ratio="16/9"
        kind="video"
        priority
        sizes="100vw"
      />
      {!skill.media.hero && !skill.media.heroVideo && (
        <div className="pointer-events-none absolute inset-0 flex items-center justify-center overflow-hidden" aria-hidden>
          <motion.span
            className="absolute h-[55%] aspect-square rounded-full border border-graphite"
            animate={{ scale: [1, 1.15, 1] }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
          />
          <motion.span
            className="absolute h-[38%] aspect-square border border-ash/60"
            animate={{ rotate: 360 }}
            transition={{ duration: 24, repeat: Infinity, ease: "linear" }}
          />
          <motion.span
            className="absolute h-[22%] aspect-square rounded-full bg-white/[0.06]"
            animate={{ x: ["-140%", "140%", "-140%"] }}
            transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
          />
        </div>
      )}
    </div>
  );
}

const visuals = {
  cinematic: Cinematic,
  editorial: Editorial,
  mosaic: Mosaic,
  browser: Browser,
  phones: Phones,
  prompt: Prompt,
  compare: Compare,
  frames: Frames,
  motion: MotionStage,
};

/* ------------------------------------------------------------------- hero */

export default function SkillHero({ skill, index, total }: { skill: Skill; index: string; total: number }) {
  const Visual = visuals[skill.heroVariant];
  const reduce = useReducedMotion();
  const wide = ["cinematic", "frames", "motion", "mosaic", "browser"].includes(skill.heroVariant);

  return (
    <section className="relative overflow-hidden pb-20 pt-32 md:pb-28 md:pt-40" aria-labelledby="skill-title">
      <span
        className="display text-outline pointer-events-none absolute -right-4 top-20 select-none text-[clamp(10rem,30vw,28rem)] leading-none opacity-40"
        aria-hidden
      >
        {index}
      </span>
      <div className="container-x relative">
        <div className={wide ? "" : "grid gap-14 lg:grid-cols-12 lg:items-end"}>
          <div className={wide ? "mb-14 grid gap-10 lg:grid-cols-12 lg:items-end" : "lg:col-span-6"}>
            <div className={wide ? "lg:col-span-8" : ""}>
              <motion.p
                className="eyebrow mb-8 flex items-center gap-4"
                initial={reduce ? false : { opacity: 0, x: -16 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 1, delay: 0.3, ease }}
              >
                <span className="text-white">
                  {index} / {String(total).padStart(2, "0")}
                </span>
                <span className="h-px w-10 bg-graphite" aria-hidden />
                {skill.title}
              </motion.p>
              <h1 id="skill-title" className="display text-[clamp(2.8rem,7.5vw,8rem)]">
                <RevealLines lines={splitTagline(skill.tagline)} animateOnMount delay={0.35} />
              </h1>
            </div>
            <motion.div
              initial={reduce ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.7, ease }}
              className={wide ? "lg:col-span-4" : "mt-10"}
            >
              <p className="max-w-md text-[15px] leading-relaxed text-mist">{skill.summary}</p>
              <div className="mt-8 flex flex-wrap gap-3">
                <ButtonLink href="#work">See the Work</ButtonLink>
                <ButtonLink href="/contact" variant="ghost">
                  Start a Project
                </ButtonLink>
              </div>
            </motion.div>
          </div>
          <motion.div
            className={wide ? "" : "lg:col-span-6"}
            initial={reduce ? false : { opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.3, delay: 0.5, ease }}
          >
            <Visual skill={skill} />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
