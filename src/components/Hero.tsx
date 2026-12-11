"use client";

import dynamic from "next/dynamic";
import { motion, useMotionValue, useReducedMotion, useSpring, useTransform } from "framer-motion";
import { useEffect } from "react";
import { personal } from "@/data/personal";
import Media from "./ui/Media";
import ButtonLink from "./ui/Button";
import { RevealLines } from "./ui/Reveal";

const HeroScene = dynamic(() => import("./three/HeroScene"), {
  ssr: false,
  loading: () => (
    <div className="h-full w-full bg-[radial-gradient(circle_at_50%_50%,#2a2a2a_0%,transparent_45%)]" />
  ),
});

const ease = [0.16, 1, 0.3, 1] as const;

export default function Hero() {
  const { hero } = personal;
  const reduce = useReducedMotion();
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 60, damping: 20 });
  const sy = useSpring(my, { stiffness: 60, damping: 20 });
  const portraitX = useTransform(sx, (v) => v * -14);
  const portraitY = useTransform(sy, (v) => v * -10);
  const sceneX = useTransform(sx, (v) => v * 22);
  const sceneY = useTransform(sy, (v) => v * 16);

  useEffect(() => {
    if (reduce) return;
    const onMove = (e: PointerEvent) => {
      mx.set((e.clientX / window.innerWidth) * 2 - 1);
      my.set((e.clientY / window.innerHeight) * 2 - 1);
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, [mx, my, reduce]);

  return (
    <section className="relative isolate flex min-h-[100svh] flex-col overflow-hidden pt-28 lg:pt-32" aria-labelledby="hero-title">
      {/* faint grid lines */}
      <div className="pointer-events-none absolute inset-0 -z-10" aria-hidden>
        <div className="container-x grid h-full grid-cols-4 lg:grid-cols-12">
          {Array.from({ length: 12 }).map((_, i) => (
            <span key={i} className={`border-l border-white/[0.035] ${i > 3 ? "hidden lg:block" : ""}`} />
          ))}
        </div>
      </div>

      <div className="container-x relative grid flex-1 grid-cols-1 items-center gap-y-12 lg:grid-cols-12 lg:gap-x-8">
        {/* TEXT */}
        <div className="relative z-20 lg:col-span-7">
          <motion.p
            className="eyebrow mb-8 flex items-center gap-4"
            initial={reduce ? false : { opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1, delay: 0.2, ease }}
          >
            <span className="h-px w-10 bg-white" aria-hidden />
            {hero.label}
          </motion.p>

          <h1 id="hero-title" className="display text-[clamp(3rem,8.6vw,9.25rem)]">
            <RevealLines lines={hero.headline} animateOnMount delay={0.3} />
          </h1>

          <motion.div
            initial={reduce ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.85, ease }}
            className="mt-10 flex max-w-xl flex-col gap-10 lg:mt-12"
          >
            <p className="text-[15px] leading-relaxed text-mist md:text-base">{hero.description}</p>
            <div className="flex flex-wrap gap-3">
              <ButtonLink href={hero.primaryCta.href}>{hero.primaryCta.label}</ButtonLink>
              <ButtonLink href={hero.secondaryCta.href} variant="ghost">
                {hero.secondaryCta.label}
              </ButtonLink>
            </div>
          </motion.div>
        </div>

        {/* VISUAL */}
        <div className="relative mx-auto w-full max-w-[460px] lg:col-span-5 lg:max-w-none">
          <motion.div
            style={{ x: portraitX, y: portraitY }}
            initial={reduce ? false : { clipPath: "inset(100% 0% 0% 0%)" }}
            animate={{ clipPath: "inset(0% 0% 0% 0%)" }}
            transition={{ duration: 1.6, delay: 0.4, ease }}
            className="relative ml-auto w-[82%] lg:w-[78%]"
          >
            {/* HERO PHOTOGRAPH — set personal.portrait in src/data/personal.ts */}
            <Media
              src={personal.portrait}
              alt={`Portrait of ${personal.name}`}
              label="Your portrait"
              hint="/public/images/profile/portrait.jpg"
              ratio="4/5"
              priority
              sizes="(max-width: 1024px) 80vw, 35vw"
            />
            <div className="mt-3 flex justify-between font-display text-[10px] uppercase tracking-[0.25em] text-ash">
              <span>{personal.role}</span>
              <span>©{new Date().getFullYear()}</span>
            </div>
          </motion.div>

          {/* 3D sculpture overlapping the portrait edge */}
          <motion.div
            style={{ x: sceneX, y: sceneY }}
            initial={reduce ? false : { opacity: 0, scale: 0.85 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 2, delay: 0.9, ease }}
            className="pointer-events-none absolute -left-[12%] bottom-[2%] z-10 aspect-square w-[72%] lg:-left-[26%] lg:bottom-[-6%] lg:w-[76%]"
          >
            <HeroScene />
          </motion.div>
        </div>
      </div>

      {/* Scroll cue + statement marquee */}
      <div className="relative z-20 mt-14 border-t border-graphite/70 lg:mt-10">
        <div className="flex overflow-hidden py-5 select-none" aria-hidden>
          <div className="flex shrink-0 animate-marquee items-center whitespace-nowrap">
            {Array.from({ length: 2 }).map((_, k) => (
              <div key={k} className="flex shrink-0 items-center">
                {Array.from({ length: 3 }).map((__, r) =>
                  hero.statement.map((word, i) => (
                    <span key={`${k}-${r}-${i}`} className="flex items-center">
                      <span
                        className={`display px-6 text-[clamp(2rem,4.5vw,4.5rem)] ${i % 2 ? "text-outline" : "text-white"}`}
                      >
                        {word}
                      </span>
                      <span className="h-2 w-2 rounded-full bg-graphite" />
                    </span>
                  )),
                )}
              </div>
            ))}
          </div>
        </div>
        <p className="sr-only">{hero.statement.join(" ")}</p>
      </div>
    </section>
  );
}
