"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef } from "react";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  type MotionValue,
} from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { personal } from "@/data/personal";

const ease = [0.16, 1, 0.3, 1] as const;

/** Geometric "sun" used as the default floating decoration. */
function Sun({ className }: { className?: string }) {
  const petals = 18;
  return (
    <svg viewBox="0 0 200 200" className={className} aria-hidden>
      <defs>
        <radialGradient id="sun-core" cx="45%" cy="40%" r="60%">
          <stop offset="0%" stopColor="#1d5c57" />
          <stop offset="100%" stopColor="#0a2826" />
        </radialGradient>
        <linearGradient id="sun-petal" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#a52a37" />
          <stop offset="100%" stopColor="#6c151e" />
        </linearGradient>
      </defs>
      {Array.from({ length: petals }).map((_, i) => (
        <ellipse
          key={i}
          cx="100"
          cy="38"
          rx="15"
          ry="40"
          fill="url(#sun-petal)"
          stroke="#5a1018"
          strokeWidth="1"
          transform={`rotate(${(360 / petals) * i + (i % 2 ? 6 : 0)} 100 100)`}
        />
      ))}
      <circle cx="100" cy="100" r="42" fill="url(#sun-core)" />
      {Array.from({ length: 40 }).map((_, i) => {
        const a = i * 2.399963;
        const r = 4.8 * Math.sqrt(i);
        return <circle key={i} cx={Math.round((100 + Math.cos(a) * r) * 100) / 100} cy={Math.round((100 + Math.sin(a) * r) * 100) / 100} r="1.6" fill="#f5dabf" opacity="0.8" />;
      })}
    </svg>
  );
}

/** Placeholder silhouette shown until you add a transparent cut-out photo. */
function CutoutPlaceholder() {
  return (
    <div className="relative h-full w-full">
      <svg viewBox="0 0 400 520" preserveAspectRatio="xMidYMax meet" className="h-full w-full" aria-hidden>
        <path
          d="M200 40c52 0 88 40 88 96 0 40-18 72-44 88v26c70 12 132 46 150 110 8 30 6 100 6 160H0c0-60-2-130 6-160 18-64 80-98 150-110v-26c-26-16-44-48-44-88 0-56 36-96 88-96z"
          fill="#0f3d3a"
          stroke="#fdf6ee"
          strokeWidth="9"
          strokeLinejoin="round"
        />
      </svg>
      <span className="absolute inset-x-0 top-[46%] text-center text-[11px] uppercase tracking-[0.3em] text-white/60">
        Your cut-out photo
        <br />
        <span className="normal-case tracking-normal text-white/40">transparent PNG · personal.cutout</span>
      </span>
    </div>
  );
}

function Decor({
  i,
  src,
  className,
  mx,
  my,
  depth,
}: {
  i: number;
  src: string;
  className: string;
  mx: MotionValue<number>;
  my: MotionValue<number>;
  depth: number;
}) {
  const x = useTransform(mx, (v) => v * depth);
  const y = useTransform(my, (v) => v * depth);
  return (
    <motion.div style={{ x, y }} className={`pointer-events-none absolute ${className}`}>
      <motion.div
        initial={{ scale: 0, rotate: -90, opacity: 0 }}
        animate={{ scale: 1, rotate: 0, opacity: 1 }}
        transition={{ type: "spring", stiffness: 90, damping: 14, delay: 1 + i * 0.12 }}
        className="h-full w-full"
      >
        <div className="h-full w-full animate-spin-slow" style={{ animationDirection: i % 2 ? "reverse" : "normal" }}>
          {src ? (
            <Image src={src} alt="" fill sizes="20vw" className="object-contain" />
          ) : (
            <Sun className="h-full w-full drop-shadow-[0_12px_18px_rgba(120,60,0,0.25)]" />
          )}
        </div>
      </motion.div>
    </motion.div>
  );
}

const decorSlots = [
  { cls: "left-[28%] top-[50%] h-[11vw] w-[11vw] max-md:left-[2%] max-md:top-[56%] max-md:h-[24vw] max-md:w-[24vw]", depth: 18 },
  { cls: "left-[16%] bottom-[-6%] h-[18vw] w-[18vw] max-md:left-[-8%] max-md:bottom-[-4%] max-md:h-[36vw] max-md:w-[36vw]", depth: 30 },
  { cls: "right-[24%] top-[56%] h-[12vw] w-[12vw] max-md:right-[0%] max-md:top-[60%] max-md:h-[26vw] max-md:w-[26vw]", depth: -22 },
  { cls: "right-[26%] bottom-[-9%] h-[9vw] w-[9vw] max-md:right-[10%] max-md:bottom-[-5%] max-md:h-[20vw] max-md:w-[20vw]", depth: -34 },
];

export default function HeroIntro() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const mx = useSpring(useMotionValue(0), { stiffness: 50, damping: 18 });
  const my = useSpring(useMotionValue(0), { stiffness: 50, damping: 18 });

  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const nameY = useTransform(scrollYProgress, [0, 1], ["0%", "35%"]);
  const photoScale = useTransform(scrollYProgress, [0, 1], [1, 1.08]);
  const textY = useTransform(scrollYProgress, [0, 1], ["0%", "-40%"]);
  const nameX = useTransform(mx, (v) => v * -10);
  const photoX = useTransform(mx, (v) => v * 8);

  useEffect(() => {
    if (reduce) return;
    const onMove = (e: PointerEvent) => {
      mx.set((e.clientX / window.innerWidth) * 2 - 1);
      my.set((e.clientY / window.innerHeight) * 2 - 1);
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, [mx, my, reduce]);

  const name = personal.firstName;
  const nameSize = `min(${Math.min(21.5, 150 / name.length)}vw, 24rem)`;

  return (
    <section
      ref={ref}
      aria-labelledby="hero-name"
      className="relative isolate h-[100svh] min-h-[560px] overflow-hidden bg-cream max-md:min-h-[640px]"
    >
      {/* Oversized name behind the photo */}
      <motion.h1
        id="hero-name"
        style={{ y: nameY, x: nameX, fontSize: nameSize }}
        className="absolute inset-x-0 top-[9%] -z-10 select-none whitespace-nowrap text-center font-semibold leading-[0.8] tracking-[-0.05em] text-taupe max-md:top-[17%]"
      >
        <span className="sr-only">{personal.name}, </span>
        {name.split("").map((ch, i) => (
          <span key={i} className="inline-block overflow-hidden pb-[0.06em] align-bottom" aria-hidden>
            <motion.span
              className="inline-block"
              initial={reduce ? false : { y: "110%" }}
              animate={{ y: "0%" }}
              transition={{ duration: 1.2, delay: 0.25 + i * 0.05, ease }}
            >
              {ch === " " ? "\u00A0" : ch}
            </motion.span>
          </span>
        ))}
      </motion.h1>

      {/* Cut-out photo */}
      <motion.div
        style={{ scale: photoScale, x: photoX }}
        initial={reduce ? false : { y: "30%", opacity: 0 }}
        animate={{ y: "0%", opacity: 1 }}
        transition={{ duration: 1.4, delay: 0.55, ease }}
        className="absolute bottom-0 left-1/2 z-10 h-[76%] w-[42vw] max-w-[640px] origin-bottom -translate-x-1/2 max-md:h-[56%] max-md:w-[78vw]"
      >
        {personal.cutout ? (
          <Image
            src={personal.cutout}
            alt={`Photo of ${personal.name}`}
            fill
            priority
            sizes="(max-width: 768px) 80vw, 42vw"
            className="object-contain object-bottom [filter:drop-shadow(0_0_0_#fdf6ee)_drop-shadow(3px_0_0_#fdf6ee)_drop-shadow(-3px_0_0_#fdf6ee)_drop-shadow(0_-3px_0_#fdf6ee)]"
          />
        ) : (
          <CutoutPlaceholder />
        )}
      </motion.div>

      {decorSlots.map((d, i) => (
        <Decor key={i} i={i} src={personal.heroDecor[i] ?? ""} className={`z-[5] ${i % 2 ? "z-20" : ""} ${d.cls}`} mx={mx} my={my} depth={d.depth} />
      ))}

      {/* Bottom fade */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 z-30 h-[18%] bg-gradient-to-t from-white via-white/70 to-transparent" />

      {/* Greeting */}
      <motion.div
        style={{ y: textY }}
        initial={reduce ? false : { opacity: 0, x: -30 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 1.1, delay: 0.9, ease }}
        className="absolute left-[4.5vw] top-[54%] z-40 max-md:left-5 max-md:top-auto max-md:bottom-[60%] max-md:hidden"
      >
        <p className="text-[clamp(1.4rem,2.2vw,2.1rem)] font-semibold leading-tight tracking-[-0.02em] text-ink">
          {personal.hero.greeting}
        </p>
        <p className="text-[clamp(2.2rem,3.5vw,3.4rem)] font-semibold leading-[1.05] tracking-[-0.03em] text-black">
          {personal.firstName}
        </p>
        <p className="mt-2 text-[clamp(0.9rem,1.15vw,1.05rem)] leading-snug text-ink">
          {personal.hero.tagline[0]}
          <br />
          {personal.hero.tagline[1]}
        </p>
      </motion.div>

      {/* Intro + About link (right) */}
      <motion.div
        initial={reduce ? false : { opacity: 0, x: 30 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 1.1, delay: 1.05, ease }}
        className="absolute right-[4.5vw] top-[56%] z-40 max-w-[18rem] text-right max-lg:hidden"
      >
        <p className="text-[15px] leading-relaxed text-ink">{personal.role}. Visual storytelling across photo, video, design and e-commerce.</p>
        <Link href="/about" className="group mt-4 inline-flex items-center gap-2 text-[15px] font-medium text-black">
          About Me
          <span className="grid h-8 w-8 place-items-center rounded-full bg-black text-white transition-colors group-hover:bg-bordo">
            <ArrowUpRight className="h-4 w-4" />
          </span>
        </Link>
      </motion.div>

      {/* Mobile greeting */}
      <div className="absolute inset-x-5 top-[34%] z-40 md:hidden">
        <p className="text-xl font-semibold text-ink">{personal.hero.greeting}</p>
        <p className="text-4xl font-semibold tracking-[-0.03em] text-black">{personal.firstName}</p>
        <p className="mt-1 text-[14px] text-ink">{personal.hero.tagline.join(" ")}</p>
      </div>
    </section>
  );
}
