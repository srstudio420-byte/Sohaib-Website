"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import Matter from "matter-js";
import { tools, type Tool, type ToolId } from "@/data/tools";

/**
 * MY CREATIVE TOOLKIT — polaroid tool cards fall into the section with real
 * physics (matter-js) when it scrolls into view. On desktop they can be
 * dragged and thrown. Page scrolling is never captured.
 */

const ids = Object.keys(tools) as ToolId[];

export default function ToolkitDrop() {
  const root = useRef<HTMLElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const cards = useRef<(HTMLDivElement | null)[]>([]);
  const [still, setStill] = useState(false);

  useEffect(() => {
    const el = stage.current;
    if (!el) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) {
      setStill(true);
      return;
    }

    let engine: Matter.Engine | null = null;
    let runner: Matter.Runner | null = null;
    let raf = 0;
    let started = false;

    const start = () => {
      if (started) return;
      started = true;
      const { Engine, Runner, Bodies, Composite, Mouse, MouseConstraint, Body } = Matter;
      const W = el.clientWidth;
      const H = el.clientHeight;
      engine = Engine.create({ gravity: { x: 0, y: 1, scale: 0.0012 } });
      const wall = 200;
      Composite.add(engine.world, [
        Bodies.rectangle(W / 2, H + wall / 2, W * 3, wall, { isStatic: true }),
        Bodies.rectangle(-wall / 2, H / 2, wall, H * 4, { isStatic: true }),
        Bodies.rectangle(W + wall / 2, H / 2, wall, H * 4, { isStatic: true }),
      ]);

      const bodies = cards.current.map((card, i) => {
        if (!card) return null;
        const w = card.offsetWidth;
        const h = card.offsetHeight;
        const b = Bodies.rectangle(
          W * (0.12 + ((i * 0.37) % 0.76)),
          -h - i * 140,
          w,
          h,
          { chamfer: { radius: 10 }, restitution: 0.35, friction: 0.4, frictionAir: 0.012, density: 0.002 },
        );
        Body.setAngle(b, ((i % 5) - 2) * 0.25);
        Body.setAngularVelocity(b, ((i % 3) - 1) * 0.03);
        return b;
      });
      Composite.add(engine.world, bodies.filter(Boolean) as Matter.Body[]);

      if (window.matchMedia("(pointer: fine)").matches) {
        const mouse = Mouse.create(el);
        // matter-js listens to the wheel and would block page scrolling: remove it.
        const m = mouse as unknown as { mousewheel: EventListener; element: HTMLElement };
        el.removeEventListener("wheel", m.mousewheel);
        el.removeEventListener("mousewheel", m.mousewheel);
        el.removeEventListener("DOMMouseScroll", m.mousewheel);
        const mc = MouseConstraint.create(engine, { mouse, constraint: { stiffness: 0.2, render: { visible: false } } });
        Composite.add(engine.world, mc);
      }

      runner = Runner.create();
      Runner.run(runner, engine);
      const sync = () => {
        bodies.forEach((b, i) => {
          const c = cards.current[i];
          if (!b || !c) return;
          c.style.transform = `translate(${b.position.x - c.offsetWidth / 2}px, ${b.position.y - c.offsetHeight / 2}px) rotate(${b.angle}rad)`;
        });
        raf = requestAnimationFrame(sync);
      };
      sync();
    };

    const io = new IntersectionObserver(([e]) => e.isIntersecting && start(), { threshold: 0.35 });
    io.observe(el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
      if (runner) Matter.Runner.stop(runner);
      if (engine) {
        Matter.Composite.clear(engine.world, false);
        Matter.Engine.clear(engine);
      }
    };
  }, []);

  return (
    <section ref={root} aria-labelledby="toolkit-title" className="relative overflow-hidden bg-black">
      <div ref={stage} className="relative h-[100svh] min-h-[560px] select-none">
        <h2
          id="toolkit-title"
          className="pointer-events-none absolute inset-x-0 top-[14%] text-center text-[clamp(2.6rem,6.6vw,6rem)] font-semibold leading-[0.95] tracking-[-0.05em] text-cream/30"
        >
          My Creative
          <br />
          Toolkit
        </h2>
        <ul aria-label="Tools">
          {ids.map((id, i) => {
            const t: Tool = tools[id];
            const staticPos = { left: `${8 + ((i * 23) % 80)}%`, top: `${48 + ((i * 17) % 34)}%`, rotate: `${((i % 5) - 2) * 9}deg` };
            return (
              <li key={id}>
                <div
                  ref={(n) => {
                    cards.current[i] = n;
                  }}
                  data-cursor="Drag"
                  className="absolute left-0 top-0 w-[118px] cursor-grab rounded-[10px] bg-white p-[10px] pb-9 shadow-[0_16px_30px_rgba(0,0,0,0.45)] active:cursor-grabbing md:w-[178px] md:p-3 md:pb-12"
                  style={still ? { ...staticPos, transform: `rotate(${staticPos.rotate})` } : { transform: "translate(-999px,-999px)" }}
                >
                  <div
                    className="relative grid aspect-square place-items-center overflow-hidden rounded-[8px]"
                    style={{ background: t.bg, color: t.fg }}
                  >
                    {t.icon ? (
                      <Image src={t.icon} alt="" fill sizes="180px" className="object-contain p-3" draggable={false} />
                    ) : (
                      <span className="text-[2.6rem] font-bold tracking-[-0.04em] md:text-[4rem]">{t.mark}</span>
                    )}
                  </div>
                  <p className="absolute inset-x-0 bottom-2.5 text-center text-[12px] font-medium text-black md:bottom-4 md:text-[14px]">{t.name}</p>
                </div>
              </li>
            );
          })}
        </ul>
        <p className="pointer-events-none absolute inset-x-0 top-[calc(14%+min(13.4vw,13rem))] text-center text-[13px] text-white/60 max-md:hidden">
          Drag the cards
        </p>
      </div>
    </section>
  );
}
