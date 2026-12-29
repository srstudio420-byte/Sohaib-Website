"use client";

import { useEffect, useRef } from "react";
import { gsap } from "@/lib/gsap";
import { clients } from "@/data/clients";
import { cn } from "@/lib/utils";

const notch = "[mask-image:radial-gradient(circle_7px_at_0_50%,transparent_97%,#000),radial-gradient(circle_7px_at_100%_50%,transparent_97%,#000)] [mask-composite:intersect]";

/** Every client gets its own sticker: colour, shape, size and tilt all change. */
const looks = [
  { c: "bg-cream text-bordo rounded-full", s: "text-[1.5em]", r: -4 },
  { c: "bg-accent text-black rounded-[6px]", s: "text-[1.15em]", r: 3 },
  { c: "bg-bordo text-cream rounded-[12px]", s: "text-[1.3em]", r: -2 },
  { c: `bg-white text-black px-[1.1em] ${notch}`, s: "text-[1.2em]", r: 4 },
  { c: "border-[1.5px] border-cream bg-black text-cream rounded-full", s: "text-[1.1em]", r: -3 },
  { c: "bg-cloud text-bordo rounded-[4px] [clip-path:polygon(0_0,94%_0,100%_50%,94%_100%,0_100%)] pr-[1.3em]", s: "text-[1.45em]", r: 2 },
  { c: "bg-white text-bordo rounded-[18px_4px]", s: "text-[1.3em]", r: -5 },
];

/**
 * CLIENT STICKERS (About page, "Creative Director" card)
 * Names are slapped on one by one while the number counts up. Afterwards one
 * sticker at a time gives a little jump. Names: src/data/clients.ts
 */
export default function ClientStickers() {
  const root = useRef<HTMLDivElement>(null);
  const count = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const items = [...el.querySelectorAll<HTMLElement>("[data-sticker-item]")];
    const tilt = (i: number) => looks[i % looks.length].r;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      items.forEach((n, i) => gsap.set(n, { rotate: tilt(i) }));
      return;
    }
    const show = (n: number) => {
      if (count.current) count.current.textContent = String(n);
    };
    const ctx = gsap.context(() => {
      // One sticker after another jumps, for as long as the card is on screen.
      const idle = gsap.timeline({ repeat: -1, paused: true });
      items.forEach((_, k) => {
        const i = (k * 7) % items.length; // hop around instead of going in order
        idle
          .to(items[i], { scale: 1.16, y: -5, rotate: -tilt(i), duration: 0.28, ease: "back.out(3)" })
          .to(items[i], { scale: 1, y: 0, rotate: tilt(i), duration: 0.4, ease: "power2.out" }, "+=0.25");
      });
      const stick = gsap.timeline({ paused: true, onComplete: () => void idle.play() });
      items.forEach((n, i) => {
        stick
          .fromTo(n, { scale: 2.4, opacity: 0, rotate: tilt(i) * 6 }, { scale: 1, opacity: 1, rotate: tilt(i), duration: 0.32, ease: "power3.in" }, i * 0.13)
          .call(show, [i + 1], i * 0.13 + 0.3);
      });
      show(0);
      const st = {
        trigger: el,
        start: "top 78%",
        onEnter: () => void stick.play(),
        onLeave: () => void idle.pause(),
        onEnterBack: () => void (stick.progress() === 1 && idle.play()),
        // Scrolled back above the card: get ready to stick them on again.
        onLeaveBack: () => {
          idle.pause(0);
          stick.pause(0);
          show(0);
        },
      };
      gsap.timeline({ scrollTrigger: st });
    }, el);
    return () => ctx.revert();
  }, []);

  return (
    <div ref={root}>
      <p className="flex items-end gap-3 text-cream">
        <span ref={count} className="min-w-[1.15em] text-[clamp(3.2rem,4.6vw,5rem)] font-semibold leading-[0.8] tracking-[-0.06em] tabular-nums">
          {clients.length}
        </span>
        <span className="text-[15px] leading-tight text-white/80">
          clients trusted me
          <br />
          with their brand
        </span>
      </p>
      <ul className="mt-6 flex flex-wrap items-center justify-center gap-x-1.5 gap-y-2 text-[clamp(0.85rem,1vw,1.05rem)]">
        {clients.map((c, i) => {
          const l = looks[i % looks.length];
          return (
            <li key={c} data-sticker-item className="relative hover:z-10">
              <span
                className={cn(
                  "block whitespace-nowrap px-[0.75em] py-[0.32em] font-semibold leading-[1.2] tracking-[-0.03em] transition-transform duration-300 ease-expo hover:scale-[1.15]",
                  l.s,
                  l.c,
                )}
              >
                {c}
              </span>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
