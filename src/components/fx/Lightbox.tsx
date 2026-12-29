"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowLeft, ArrowRight, X } from "lucide-react";
import type { DesignImage } from "@/data/designs";

interface Shot {
  items: DesignImage[];
  index: number;
  from: { x: number; y: number; w: number };
}

/** Opens the full view, growing out of the clicked element. */
export function openLightbox(items: DesignImage[], index: number, el: HTMLElement) {
  const r = el.getBoundingClientRect();
  const from = { x: r.left + r.width / 2, y: r.top + r.height / 2, w: r.width };
  window.dispatchEvent(new CustomEvent<Shot>("lightbox", { detail: { items, index, from } }));
}

/** A removed video keeps downloading and slows the next one: stop it when it leaves. */
const releaseOnClose = (v: HTMLVideoElement | null) => {
  if (!v) return;
  return () => {
    v.pause();
    v.removeAttribute("src");
    v.load();
  };
};

const round = "grid h-12 w-12 place-items-center rounded-full bg-cream text-bordo transition-colors hover:bg-white";

export default function Lightbox() {
  const [shot, setShot] = useState<Shot | null>(null);
  const [moved, setMoved] = useState(0); // 0 = just opened, otherwise last direction
  const closeBtn = useRef<HTMLButtonElement>(null);
  const box = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const isOpen = !!shot;

  const go = (d: number) => {
    setMoved(d);
    setShot((s) => s && { ...s, index: (s.index + d + s.items.length) % s.items.length });
  };

  useEffect(() => {
    const on = (e: Event) => {
      setMoved(0);
      setShot((e as CustomEvent<Shot>).detail);
    };
    window.addEventListener("lightbox", on);
    return () => window.removeEventListener("lightbox", on);
  }, []);

  useEffect(() => {
    if (!isOpen) return;
    const before = document.activeElement as HTMLElement | null;
    closeBtn.current?.focus({ preventScroll: true });
    const key = (e: KeyboardEvent) => {
      if (e.key === "Escape") setShot(null);
      else if (e.key === "ArrowRight") go(1);
      else if (e.key === "ArrowLeft") go(-1);
      else if (e.key === "Tab") {
        const b = [...(box.current?.querySelectorAll<HTMLElement>("button, video") ?? [])];
        const at = b.indexOf(document.activeElement as HTMLElement);
        e.preventDefault();
        b[(at + (e.shiftKey ? -1 : 1) + b.length) % b.length]?.focus();
      } else if ([" ", "PageDown", "PageUp", "ArrowUp", "ArrowDown", "Home", "End"].includes(e.key) && !((e.target instanceof HTMLButtonElement || e.target instanceof HTMLVideoElement) && e.key === " ")) e.preventDefault();
    };
    // Hold the page still without hiding the scrollbar (that would shift the pinned sections).
    const hold = (e: Event) => e.preventDefault();
    window.addEventListener("keydown", key);
    window.addEventListener("wheel", hold, { passive: false });
    window.addEventListener("touchmove", hold, { passive: false });
    return () => {
      window.removeEventListener("keydown", key);
      window.removeEventListener("wheel", hold);
      window.removeEventListener("touchmove", hold);
      before?.focus?.({ preventScroll: true });
    };
  }, [isOpen]);

  const it = shot?.items[shot.index];
  let w = 0;
  let h = 0;
  if (it) {
    const s = Math.min((window.innerWidth * 0.88) / it.w, (window.innerHeight * 0.78) / it.h);
    w = it.w * s;
    h = it.h * s;
  }
  const start = !shot || reduce
    ? { opacity: 0 }
    : moved
      ? { x: moved * 120, opacity: 0, rotate: moved * 3 }
      : { x: shot.from.x - window.innerWidth / 2, y: shot.from.y - window.innerHeight / 2, scale: shot.from.w / w };

  return (
    <AnimatePresence>
      {shot && it && (
        <motion.div
          ref={box}
          role="dialog"
          aria-modal="true"
          aria-label={it.video ? "Video, full view" : "Design, full view"}
          className="fixed inset-0 z-[80] grid place-items-center bg-coal/95"
          initial={{ backgroundColor: "rgba(11,48,45,0)" }}
          animate={{ backgroundColor: "rgba(11,48,45,0.95)" }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.35 }}
          onClick={() => setShot(null)}
        >
          <motion.div
            key={it.src}
            initial={start}
            animate={{ x: 0, y: 0, scale: 1, opacity: 1, rotate: 0 }}
            exit={reduce ? undefined : { scale: 0.9 }}
            transition={{ type: "spring", stiffness: 170, damping: 24 }}
            className="relative overflow-hidden rounded-[10px] shadow-[0_40px_90px_rgba(0,0,0,0.5)]"
            style={{ width: w, height: h }}
            onClick={(e) => e.stopPropagation()}
          >
            {/* The small version is already loaded, so the picture is never blank. */}
            <Image src={it.src} alt="" fill sizes="22vw" className="object-cover" />
            {it.video ? (
              <video
                key={it.video}
                ref={releaseOnClose}
                src={it.video}
                poster={it.src}
                controls
                autoPlay
                playsInline
                aria-label={it.label}
                className="absolute inset-0 h-full w-full"
                onError={(e) => {
                  // Full video not reachable: play the short preview instead.
                  if (it.preview && !e.currentTarget.src.endsWith(it.preview)) e.currentTarget.src = it.preview;
                }}
              />
            ) : (
              <Image src={it.src} alt="Selected design" fill sizes="88vw" className="object-cover" />
            )}
          </motion.div>
          <div className="absolute inset-x-0 bottom-[3vh] flex items-center justify-center gap-4" onClick={(e) => e.stopPropagation()}>
            <button type="button" aria-label="Previous" className={round} onClick={() => go(-1)}>
              <ArrowLeft className="h-5 w-5" />
            </button>
            {it.label && <span className="text-[14px] text-cream">{it.label}</span>}
            <span className="min-w-20 text-center text-[14px] tabular-nums text-cream">
              {shot.index + 1} / {shot.items.length}
            </span>
            <button type="button" aria-label="Next" className={round} onClick={() => go(1)}>
              <ArrowRight className="h-5 w-5" />
            </button>
          </div>
          <button ref={closeBtn} type="button" aria-label="Close" className={`${round} absolute right-[3vw] top-[3vh]`} onClick={() => setShot(null)}>
            <X className="h-5 w-5" />
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
