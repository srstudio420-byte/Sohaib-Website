"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { gsap } from "@/lib/gsap";
import { homeProjectTabs, projects, type Project } from "@/data/projects";
import Media from "../ui/Media";
import { cn } from "@/lib/utils";

function Card({ p, ratio, small }: { p: Project; ratio: string; small?: boolean }) {
  return (
    <Link href={`/projects/${p.slug}`} className="group relative block overflow-hidden rounded-[10px]">
      <div className="transition-transform duration-700 ease-expo group-hover:scale-[1.04]">
        <Media
          src={p.cover}
          alt={`${p.title} cover`}
          ratio={ratio}
          label={p.title}
          hint={!small && p.placeholder ? `/public/images/projects/${p.slug}/cover.jpg` : undefined}
          sizes={small ? "260px" : "(max-width: 768px) 100vw, 520px"}
        />
      </div>
      <span className="absolute bottom-3 right-3 grid h-10 w-10 translate-y-3 place-items-center rounded-full bg-orange text-white opacity-0 transition-all duration-500 ease-expo group-hover:translate-y-0 group-hover:opacity-100">
        <ArrowUpRight className="h-5 w-5" />
      </span>
    </Link>
  );
}

export default function BeyondVisuals() {
  const root = useRef<HTMLElement>(null);
  const [active, setActive] = useState(0);
  const tab = homeProjectTabs[active];
  const list = projects.filter((p) => p.categories.some((c) => tab.categories?.includes(c)));
  const take = { grid: 4, pair: 2, row: 4, glow: 0 }[tab.layout];
  const shown = (list.length ? list : projects).slice(0, take);
  while (tab.layout !== "glow" && shown.length < take) shown.push(projects[shown.length % projects.length]);

  useEffect(() => {
    const el = root.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const ctx = gsap.context(() => {
      // Heading slides in from the right and settles, like the reference.
      gsap.fromTo(
        "[data-big]",
        { xPercent: 55 },
        { xPercent: 0, ease: "power2.out", scrollTrigger: { trigger: el, start: "top 95%", end: "top 15%", scrub: 0.6 } },
      );
      gsap.from("[data-tabs]", { opacity: 0, y: 24, duration: 1, ease: "expo.out", scrollTrigger: { trigger: "[data-tabs]", start: "top 90%" } });
    }, el);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={root} aria-labelledby="beyond-title" className="overflow-hidden bg-black pb-24 pt-24 md:pb-32 md:pt-32">
      <h2
        id="beyond-title"
        data-big
        className="whitespace-nowrap pl-[0.5vw] text-[clamp(3.4rem,10.4vw,13rem)] max-md:whitespace-normal max-md:text-[15vw] max-md:leading-[0.95] font-light leading-[1.05] tracking-[-0.055em] text-[#efefef] max-md:pl-4"
      >
        Beyond the Visuals
      </h2>

      <div className="mx-auto mt-8 max-w-[1100px] px-5 md:mt-12">
        <div data-tabs role="tablist" aria-label="Project categories" className="no-scrollbar -mx-5 flex gap-2.5 overflow-x-auto px-5 md:mx-0 md:justify-center md:px-0">
          {homeProjectTabs.map((t, i) => {
            const on = i === active;
            return (
              <button
                key={t.label}
                role="tab"
                type="button"
                aria-selected={on}
                onClick={() => setActive(i)}
                className={cn(
                  "shrink-0 rounded-full border-[1.5px] px-4 py-2.5 text-[15px] transition-all duration-300 md:px-5",
                  on
                    ? "border-orange text-white shadow-[0_0_14px_rgba(255,127,0,0.6)]"
                    : "border-[#2b2b2b] text-[#6f6f6f] hover:border-white/80 hover:text-white",
                )}
              >
                {t.label}
              </button>
            );
          })}
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={active}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="mt-10 md:mt-12"
          >
            {tab.layout === "grid" && (
              <div className="grid gap-4 md:grid-cols-2">
                {shown.map((p, i) => (
                  <Card key={p.slug + i} p={p} ratio="16/9" />
                ))}
              </div>
            )}
            {tab.layout === "pair" && (
              <div className="grid gap-4 md:grid-cols-2">
                {shown.map((p, i) => (
                  <Card key={p.slug + i} p={p} ratio="16/9" />
                ))}
              </div>
            )}
            {tab.layout === "row" && (
              <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
                {shown.map((p, i) => (
                  <Card key={p.slug + i} p={p} ratio="4/5" small />
                ))}
              </div>
            )}
            {tab.layout === "glow" && (
              <div className="grid grid-cols-2 gap-6 md:gap-16">
                {tab.images?.map((img, i) => (
                  <div key={i} className="relative grid place-items-center py-6">
                    <div
                      className="absolute inset-[18%] rounded-full blur-[60px]"
                      style={{ background: img.glow, opacity: 0.55 }}
                      aria-hidden
                    />
                    <motion.div
                      className="relative aspect-[3/4] w-[78%]"
                      animate={{ y: [0, -12, 0], rotate: i ? [8, 5, 8] : [0, -2, 0] }}
                      transition={{ duration: 6 + i, repeat: Infinity, ease: "easeInOut" }}
                    >
                      {img.src ? (
                        <Image src={img.src} alt={img.alt} fill sizes="400px" className="object-contain" />
                      ) : (
                        <Media alt={img.alt} label="Product cut-out (PNG)" hint="homeProjectTabs in projects.ts" className="h-full w-full rounded-[22px] !bg-[#141414]" />
                      )}
                    </motion.div>
                  </div>
                ))}
              </div>
            )}
          </motion.div>
        </AnimatePresence>

        <div className="mt-12 flex justify-center">
          <Link
            href={tab.button?.href ?? "/projects"}
            className="group inline-flex h-12 items-center gap-3 rounded-full bg-orange px-6 text-[19px] text-white transition-colors hover:bg-white hover:text-black"
          >
            {tab.button?.label ?? "View All Projects"}
            <ArrowUpRight className="h-5 w-5 transition-transform duration-300 group-hover:rotate-45" />
          </Link>
        </div>
      </div>
    </section>
  );
}
