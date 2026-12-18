"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { skills } from "@/data/skills";
import { getTool } from "@/data/tools";
import SkillShowcase from "./home/SkillShowcase";
import SectionHeading from "./SectionHeading";
import ButtonLink from "./ui/Button";
import { cn, pad } from "@/lib/utils";

/**
 * SKILLS & EXPERTISE — one unified tab system.
 * Desktop: vertical tabs left, dynamic content right.
 * Mobile: horizontally scrollable tabs on top.
 * Content comes from src/data/skills.ts.
 */
export default function SkillTabs() {
  const [active, setActive] = useState(0);
  const reduce = useReducedMotion();
  const skill = skills[active];
  const mobileTabs = useRef<HTMLDivElement>(null);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);

  // keep the active mobile tab in view
  useEffect(() => {
    const el = mobileTabs.current?.querySelector<HTMLElement>(`[data-index="${active}"]`);
    if (el && mobileTabs.current) {
      const c = mobileTabs.current;
      c.scrollTo({ left: el.offsetLeft - c.clientWidth / 2 + el.clientWidth / 2, behavior: reduce ? "auto" : "smooth" });
    }
  }, [active, reduce]);

  const onKeyDown = (e: React.KeyboardEvent) => {
    const keys = ["ArrowDown", "ArrowRight", "ArrowUp", "ArrowLeft", "Home", "End"];
    if (!keys.includes(e.key)) return;
    e.preventDefault();
    let next = active;
    if (e.key === "ArrowDown" || e.key === "ArrowRight") next = (active + 1) % skills.length;
    if (e.key === "ArrowUp" || e.key === "ArrowLeft") next = (active - 1 + skills.length) % skills.length;
    if (e.key === "Home") next = 0;
    if (e.key === "End") next = skills.length - 1;
    setActive(next);
    tabRefs.current[next]?.focus();
  };

  return (
    <section id="skills" className="relative scroll-mt-24 py-28 md:py-40" aria-labelledby="skills-title">
      <div className="container-x">
        <SectionHeading
          index="02"
          eyebrow="Skills & Expertise"
          title={<span id="skills-title">One Creative.<br /><span className="text-outline">Many Disciplines.</span></span>}
          intro="Select a discipline to explore the work, the tools and the dedicated showcase page."
          align="split"
        />

        {/* Mobile tabs */}
        <div
          ref={mobileTabs}
          className="no-scrollbar -mx-5 mb-8 flex snap-x gap-2 overflow-x-auto px-5 sm:-mx-8 sm:px-8 lg:hidden"
          role="tablist"
          aria-label="Skills"
          onKeyDown={onKeyDown}
        >
          {skills.map((s, i) => (
            <button
              key={s.slug}
              data-index={i}
              role="tab"
              type="button"
              id={`tab-m-${s.slug}`}
              aria-selected={active === i}
              aria-controls="skill-panel"
              tabIndex={active === i ? 0 : -1}
              onClick={() => setActive(i)}
              className={cn(
                "relative shrink-0 snap-center rounded-full border px-4 py-2.5 text-[13px] transition-colors duration-300",
                active === i ? "border-white bg-white text-black" : "border-graphite text-mist",
              )}
            >
              <span className="mr-2 font-display text-[10px] opacity-60">{pad(i + 1)}</span>
              {s.title}
            </button>
          ))}
        </div>

        <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Desktop vertical tabs */}
          <div
            className="hidden lg:col-span-4 lg:block"
            role="tablist"
            aria-orientation="vertical"
            aria-label="Skills"
            onKeyDown={onKeyDown}
          >
            <ul className="border-t border-graphite">
              {skills.map((s, i) => {
                const on = active === i;
                return (
                  <li key={s.slug} className="border-b border-graphite">
                    <button
                      ref={(el) => {
                        tabRefs.current[i] = el;
                      }}
                      role="tab"
                      type="button"
                      id={`tab-${s.slug}`}
                      aria-selected={on}
                      aria-controls="skill-panel"
                      tabIndex={on ? 0 : -1}
                      onClick={() => setActive(i)}
                      className="group relative flex w-full items-center gap-5 py-[1.05rem] pl-6 text-left"
                    >
                      {on && (
                        <motion.span
                          layoutId="skill-indicator"
                          className="absolute left-0 top-1/2 h-[60%] w-px -translate-y-1/2 bg-white"
                          transition={{ type: "spring", stiffness: 400, damping: 35 }}
                        />
                      )}
                      <span className={cn("font-display text-[11px] tracking-widest transition-colors", on ? "text-white" : "text-ash")}>
                        {pad(i + 1)}
                      </span>
                      <span
                        className={cn(
                          "text-[17px] transition-all duration-500 ease-expo xl:text-lg",
                          on ? "translate-x-1 text-white" : "text-ash group-hover:translate-x-1 group-hover:text-mist",
                        )}
                      >
                        {s.title}
                      </span>
                      <span
                        className={cn(
                          "ml-auto h-px bg-white transition-all duration-700 ease-expo",
                          on ? "w-10 opacity-100" : "w-0 opacity-0",
                        )}
                        aria-hidden
                      />
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>

          {/* Dynamic content */}
          <div
            id="skill-panel"
            role="tabpanel"
            aria-labelledby={`tab-${skill.slug}`}
            className="lg:col-span-8"
          >
            <AnimatePresence mode="wait">
              <motion.div
                key={skill.slug}
                initial={reduce ? false : { opacity: 0, y: 24, filter: "blur(6px)" }}
                animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                exit={reduce ? undefined : { opacity: 0, y: -16, filter: "blur(6px)" }}
                transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
              >
                <div className="mb-8 grid gap-6 md:grid-cols-[auto_1fr] md:items-end md:gap-10">
                  <span className="display text-outline text-[clamp(4.5rem,10vw,8rem)] leading-[0.8]" aria-hidden>
                    {pad(active + 1)}
                  </span>
                  <div>
                    <h3 className="display mb-4 text-[clamp(2rem,4vw,3.25rem)]">{skill.title}</h3>
                    <p className="max-w-xl text-[15px] leading-relaxed text-mist">{skill.summary}</p>
                  </div>
                </div>

                <SkillShowcase skill={skill} />

                <div className="mt-8 flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
                  <div>
                    <p className="eyebrow mb-3">Tools</p>
                    <ul className="flex flex-wrap gap-2">
                      {skill.tools.map((t) => (
                        <li
                          key={t}
                          className="rounded-full border border-graphite px-3 py-1.5 text-[12px] text-mist"
                        >
                          {getTool(t).name}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="flex flex-wrap gap-3">
                    <ButtonLink href={`/projects?category=${skill.projectCategory}`} variant="ghost">
                      View Projects
                    </ButtonLink>
                    <ButtonLink href={`/skills/${skill.slug}`}>Explore {skill.title}</ButtonLink>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
