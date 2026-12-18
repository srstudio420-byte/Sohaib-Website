"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { gsap } from "@/lib/gsap";
import { projects, type ProjectCategory } from "@/data/projects";
import Media from "../ui/Media";
import { cn } from "@/lib/utils";

/** Tabs of the "Beyond the Visuals" project section. Edit labels or categories freely. */
const tabs: { label: string; categories: ProjectCategory[] }[] = [
  { label: "Photography & Videography", categories: ["photography", "videography"] },
  { label: "Design & Branding", categories: ["graphic-design", "brand-identity"] },
  { label: "Content, Motion & AI", categories: ["content-creation", "motion-graphics", "ai-content"] },
  { label: "E-commerce", categories: ["ecommerce"] },
];

export default function BeyondVisuals() {
  const root = useRef<HTMLElement>(null);
  const [active, setActive] = useState(0);
  const list = projects.filter((p) => p.categories.some((c) => tabs[active].categories.includes(c)));
  const shown = list.length ? list : projects.slice(0, 4);

  useEffect(() => {
    const el = root.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        "[data-big]",
        { xPercent: 18 },
        { xPercent: -38, ease: "none", scrollTrigger: { trigger: el, start: "top bottom", end: "center top", scrub: 0.6 } },
      );
    }, el);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={root} aria-labelledby="beyond-title" className="overflow-hidden bg-black pb-24 pt-20 md:pb-32 md:pt-28">
      <h2
        id="beyond-title"
        data-big
        className="whitespace-nowrap pl-[8vw] text-[clamp(4.5rem,13.5vw,14rem)] font-normal leading-[1.05] tracking-[-0.045em] text-[#ececec]"
      >
        Beyond the Visuals
      </h2>

      <div className="mx-auto mt-10 max-w-[1080px] px-5 md:mt-16">
        <div role="tablist" aria-label="Project categories" className="no-scrollbar -mx-5 flex gap-3 overflow-x-auto px-5 md:mx-0 md:flex-wrap md:justify-center md:px-0">
          {tabs.map((t, i) => {
            const on = i === active;
            return (
              <button
                key={t.label}
                role="tab"
                type="button"
                aria-selected={on}
                onClick={() => setActive(i)}
                className={cn(
                  "shrink-0 rounded-full border-2 px-5 py-3 text-[15px] transition-all duration-300 md:px-6",
                  on
                    ? "border-orange text-white shadow-[0_0_14px_rgba(255,127,0,0.55)]"
                    : "border-[#2a2a2a] text-[#6f6f6f] hover:border-[#444] hover:text-white",
                )}
              >
                {t.label}
              </button>
            );
          })}
        </div>

        <AnimatePresence mode="wait">
          <motion.ul
            key={active}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="mt-12 grid gap-5 md:grid-cols-2"
          >
            {shown.map((p) => (
              <li key={p.slug}>
                <Link href={`/projects/${p.slug}`} className="group relative block overflow-hidden rounded-[10px]">
                  <div className="transition-transform duration-700 ease-expo group-hover:scale-[1.04]">
                    <Media
                      src={p.cover}
                      alt={`${p.title} cover`}
                      ratio="16/9"
                      label={p.title}
                      hint={p.placeholder ? `/public/images/projects/${p.slug}/cover.jpg` : undefined}
                      sizes="(max-width: 768px) 100vw, 520px"
                    />
                  </div>
                  <span className="absolute bottom-4 right-4 grid h-11 w-11 translate-y-3 place-items-center rounded-full bg-orange text-white opacity-0 transition-all duration-500 ease-expo group-hover:translate-y-0 group-hover:opacity-100">
                    <ArrowUpRight className="h-5 w-5" />
                  </span>
                </Link>
              </li>
            ))}
          </motion.ul>
        </AnimatePresence>

        <div className="mt-12 flex justify-center">
          <Link
            href="/projects"
            className="group inline-flex h-12 items-center gap-3 rounded-full bg-orange px-6 text-[19px] text-white transition-colors hover:bg-white hover:text-black"
          >
            View All Projects
            <ArrowUpRight className="h-5 w-5 transition-transform duration-300 group-hover:rotate-45" />
          </Link>
        </div>
      </div>
    </section>
  );
}
