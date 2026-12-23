"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import {
  AnimatePresence,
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

/** Default floating decoration: a camera lens with the aperture showing. */
const DEFAULT_DECOR = "/images/profile/lens.webp";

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
  focal,
  onShoot,
}: {
  i: number;
  src: string;
  className: string;
  mx: MotionValue<number>;
  my: MotionValue<number>;
  depth: number;
  focal: string;
  onShoot: () => void;
}) {
  const x = useTransform(mx, (v) => v * depth);
  const y = useTransform(my, (v) => v * depth);
  return (
    <motion.div style={{ x, y }} className={`pointer-events-none absolute ${className}`}>
      <motion.div
        initial={{ scale: 0, rotate: -90, opacity: 0 }}
        animate={{ scale: 1, rotate: 0, opacity: 1 }}
        transition={{ type: "spring", stiffness: 90, damping: 14, delay: 1 + i * 0.12 }}
        whileTap={{ scale: 0.86 }}
        className="h-full w-full"
      >
        <button
          type="button"
          onClick={onShoot}
          data-cursor="Click"
          aria-label={`Take a photo with the ${focal} lens`}
          className="pointer-events-auto block h-full w-full cursor-pointer rounded-full"
        >
        <span
          className="block relative h-full w-full animate-spin-slow"
          style={{ animationDirection: i % 2 ? "reverse" : "normal" }}
        >
          <Image
            src={src || DEFAULT_DECOR}
            alt=""
            fill
            sizes="(max-width: 768px) 40vw, 22vw"
            className="object-contain drop-shadow-[0_22px_26px_rgba(15,61,58,0.35)]"
          />
        </span>
        </button>
      </motion.div>
    </motion.div>
  );
}

/** Three lenses, big to small: the biggest in front of the photo, then two smaller ones behind it. */
const decorSlots = [
  { cls: "left-[29%] bottom-[13%] h-[14vw] w-[14vw] max-md:left-[3%] max-md:bottom-[10%] max-md:h-[34vw] max-md:w-[34vw]", depth: 30, front: true, focal: "24mm", zoom: 1 },
  { cls: "right-[24.5%] top-[31%] h-[10vw] w-[10vw] max-md:right-[5%] max-md:top-[50%] max-md:h-[25vw] max-md:w-[25vw]", depth: -22, front: false, focal: "50mm", zoom: 1.6 },
  { cls: "left-[39%] top-[31%] h-[6.5vw] w-[6.5vw] max-md:left-[14%] max-md:top-[47%] max-md:h-[17vw] max-md:w-[17vw]", depth: 14, front: false, focal: "85mm", zoom: 2.5 },
];

const PRINT_BG = ["#f5dabf", "#6c151e", "#0f3d3a"];

/** Polaroid taken with a hero lens: drops in, develops, can be dragged; click it to throw it away. */
function Print({ slot, turn, onDone }: { slot: number; turn: number; onDone: () => void }) {
  const d = decorSlots[slot];
  return (
    <motion.div
      drag
      dragMomentum={false}
      onTap={onDone}
      initial={{ y: -90, scale: 0.4, rotate: turn - 25, opacity: 0 }}
      animate={{ y: 0, scale: 1, rotate: turn, opacity: 1 }}
      exit={{ y: 260, rotate: turn + 40, opacity: 0, transition: { duration: 0.5, ease: "easeIn" } }}
      whileDrag={{ scale: 1.08, rotate: 0 }}
      transition={{ type: "spring", stiffness: 120, damping: 13, delay: 0.12 }}
      data-cursor="Drag"
      className="absolute inset-x-0 top-0 cursor-grab touch-none rounded-[6px] bg-white p-[6%] pb-0 shadow-[0_24px_44px_rgba(60,20,10,0.35)] active:cursor-grabbing"
    >
      <div className="relative aspect-square overflow-hidden rounded-[3px]" style={{ background: PRINT_BG[slot] }}>
        <motion.div
          className="absolute inset-0"
          initial={{ filter: "brightness(0.12) sepia(1) blur(6px)" }}
          animate={{ filter: "brightness(1) sepia(0) blur(0px)" }}
          transition={{ duration: 2.4, delay: 0.5, ease: "easeOut" }}
        >
          <div className="absolute inset-0" style={{ transform: `scale(${d.zoom})`, transformOrigin: "62% 34%" }}>
            <Image src={personal.cutout} alt="" fill sizes="(max-width: 768px) 60vw, 26vw" className="object-contain object-bottom" draggable={false} />
          </div>
        </motion.div>
      </div>
      <p className="py-[7%] text-center text-[clamp(11px,1vw,15px)] font-medium text-bordo">
        {personal.firstName}, {d.focal}
      </p>
    </motion.div>
  );
}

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

  // Clicking a lens fires the flash and leaves a polaroid (the last three stay).
  const [prints, setPrints] = useState<{ id: number; slot: number }[]>([]);
  const [shotOnce, setShotOnce] = useState(false);
  const nextId = useRef(1);
  const shoot = (slot: number) => {
    const id = nextId.current++;
    setShotOnce(true);
    setPrints((p) => [...p, { id, slot }].slice(-3));
  };
  const lastId = prints.at(-1)?.id;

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
          // Clip only the bottom edge, so round letters like "o" keep their sides.
          <span key={i} className="inline-block pb-[0.06em] align-bottom [clip-path:inset(-40%_-30%_0_-30%)]" aria-hidden>
            <motion.span
              className="inline-block origin-bottom cursor-default"
              initial={reduce ? false : { y: "115%", rotate: i % 2 ? 9 : -9, filter: "blur(10px)" }}
              animate={{ y: "0%", rotate: 0, filter: "blur(0px)" }}
              transition={{ duration: 1.3, delay: 0.25 + i * 0.07, ease }}
              whileHover={reduce ? undefined : { y: "-6%", scaleY: 1.08, color: "#ee6a2c", transition: { type: "spring", stiffness: 400, damping: 12 } }}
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
        className="pointer-events-none absolute bottom-0 left-1/2 z-10 h-[76%] w-[42vw] max-w-[640px] origin-bottom -translate-x-1/2 max-md:h-[56%] max-md:w-[78vw]"
      >
        {personal.cutout ? (
          <Image
            src={personal.cutout}
            alt={`Photo of ${personal.name}`}
            fill
            priority
            sizes="(max-width: 768px) 80vw, 42vw"
            className="object-contain object-bottom drop-shadow-[0_18px_30px_rgba(60,20,10,0.28)]"
          />
        ) : (
          <CutoutPlaceholder />
        )}
      </motion.div>

      {decorSlots.map((d, i) => (
        <Decor key={i} i={i} src={personal.heroDecor[i] ?? ""} className={`${d.front ? "z-20" : "z-[5]"} ${d.cls}`} mx={mx} my={my} depth={d.depth} focal={d.focal} onShoot={() => personal.cutout && shoot(i)} />
      ))}

      {/* Hint, gone after the first photo */}
      {personal.cutout && !shotOnce && (
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 2.4 }}
          className="pointer-events-none absolute bottom-[8%] left-[29%] z-40 w-[14vw] text-center text-[14px] text-ink max-md:bottom-[6%] max-md:left-[3%] max-md:w-[34vw]"
        >
          Click a lens
        </motion.p>
      )}

      {/* Polaroids */}
      <div className="absolute right-[5vw] top-[27%] z-40 w-[12vw] max-w-[190px] max-md:right-5 max-md:top-[25%] max-md:w-[31vw]">
        <AnimatePresence>
          {prints.map((p) => (
            <Print key={p.id} slot={p.slot} turn={[6, -7, 2][p.id % 3]} onDone={() => setPrints((l) => l.filter((q) => q.id !== p.id))} />
          ))}
        </AnimatePresence>
      </div>
      {lastId && !reduce && (
        <motion.div
          key={lastId}
          aria-hidden
          className="pointer-events-none absolute inset-0 z-50 bg-white"
          initial={{ opacity: 0.8 }}
          animate={{ opacity: 0 }}
          transition={{ duration: 0.55, ease: "easeOut" }}
        />
      )}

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
        <p className="text-[clamp(2.2rem,3.5vw,3.4rem)] font-semibold leading-[1.05] tracking-[-0.03em] text-bordo">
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
          <span className="grid h-8 w-8 place-items-center rounded-full bg-bordo text-white transition-colors group-hover:bg-accent">
            <ArrowUpRight className="h-4 w-4" />
          </span>
        </Link>
      </motion.div>

      {/* Mobile greeting */}
      <div className="absolute inset-x-5 top-[34%] z-40 md:hidden">
        <p className="text-xl font-semibold text-ink">{personal.hero.greeting}</p>
        <p className="text-4xl font-semibold tracking-[-0.03em] text-bordo">{personal.firstName}</p>
        <p className="mt-1 text-[14px] text-ink">{personal.hero.tagline.join(" ")}</p>
      </div>
    </section>
  );
}
