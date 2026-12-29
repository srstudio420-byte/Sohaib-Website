"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { gsap } from "@/lib/gsap";
import { homeProjectTabs, projects, type HomeProjectTab, type Project } from "@/data/projects";
import Image from "next/image";
import Media from "../ui/Media";
import { designGallery } from "@/data/designs";
import { photoGallery } from "@/data/photos";
import { aiGallery, motionGallery, talkingHeadGallery, videoGallery } from "@/data/videos";
import { openLightbox } from "../fx/Lightbox";
import LoopVideo from "../ui/LoopVideo";
import { cn } from "@/lib/utils";

function Card({ p, ratio, small }: { p: Project; ratio: string; small?: boolean }) {
  return (
    <div className="group relative overflow-hidden rounded-[10px]">
      <div className="transition-transform duration-700 ease-expo group-hover:scale-[1.04]">
        <Media
          src={p.cover}
          video={p.video || undefined}
          alt={`${p.title} cover`}
          ratio={ratio}
          label={p.title}
          hint={!small && p.placeholder ? `/public/images/projects/${p.slug}/cover.jpg` : undefined}
          sizes={small ? "260px" : "(max-width: 768px) 100vw, 520px"}
        />
      </div>
    </div>
  );
}

/** Empty slot shown while a skill has no real project yet (never someone else's work). */
function Slot({ tab, n, small }: { tab: HomeProjectTab; n: number; small?: boolean }) {
  return (
    <Media
      alt={`${tab.label} project slot ${n}`}
      ratio={tab.ratio}
      label={`${tab.label} project`}
      hint={small ? undefined : `projects.ts → categories: "${tab.categories[0]}"`}
      className="rounded-[10px]"
    />
  );
}

/**
 * BEYOND THE VISUALS — one button per skill. Clicking a button swaps in that
 * skill's work (from src/data/projects.ts → homeProjectTabs). Cards are not
 * links: the site has only Home, About Me and Let's Connect.
 */
export default function BeyondVisuals() {
  const root = useRef<HTMLElement>(null);
  const [active, setActive] = useState(0);
  const reduce = useReducedMotion();
  const tab = homeProjectTabs[active];
  const take = { grid: 4, pair: 2, row: 4, gallery: 0 }[tab.layout];
  const [more, setMore] = useState(12);
  const videos = { videography: videoGallery, "ai-content": aiGallery, "motion-graphics": motionGallery, "talking-head": talkingHeadGallery }[tab.categories[0] as string] ?? null;
  const isVideo = !!videos;
  const gallery = videos ?? (tab.categories[0] === "photography" ? photoGallery : designGallery);
  const shown = projects.filter((p) => p.categories.some((c) => tab.categories.includes(c))).slice(0, take);
  const empty = Math.max(0, take - shown.length);
  const small = tab.layout === "row";

  useEffect(() => {
    const el = root.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const ctx = gsap.context(() => {
      // Heading slides in from the right and settles.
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
        className="whitespace-nowrap pl-[0.5vw] text-[clamp(3.4rem,10.4vw,13rem)] font-light leading-[1.05] tracking-[-0.055em] text-cream max-md:whitespace-normal max-md:pl-4 max-md:text-[15vw] max-md:leading-[0.95]"
      >
        Beyond the Visuals
      </h2>

      <div className="mx-auto mt-8 max-w-[1100px] px-5 md:mt-12">
        <div
          data-tabs
          role="tablist"
          aria-label="Skills"
          className="no-scrollbar -mx-5 flex gap-2.5 overflow-x-auto px-5 lg:mx-0 lg:justify-center lg:px-0"
        >
          {homeProjectTabs.map((t, i) => {
            const on = i === active;
            return (
              <button
                key={t.label}
                role="tab"
                type="button"
                aria-selected={on}
                onClick={() => {
                  setActive(i);
                  setMore(12);
                }}
                className={cn(
                  "shrink-0 rounded-full border-[1.5px] px-4 py-2.5 text-[15px] transition-all duration-300 md:px-5",
                  on
                    ? "border-cream bg-cream text-bordo shadow-[0_8px_24px_rgba(0,0,0,0.25)]"
                    : "border-graphite text-mist hover:border-cream/80 hover:text-cream",
                )}
              >
                {t.label}
              </button>
            );
          })}
        </div>

        <AnimatePresence mode="wait">
          {tab.layout === "gallery" ? (
            <motion.div
              key={active}
              role="tabpanel"
              aria-label={tab.label}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
              className="mt-10 md:mt-12"
            >
              <div className={cn("columns-2 gap-3 md:gap-4", isVideo && tab.ratio === "9/16" ? "md:columns-4" : "md:columns-3")}>
                {gallery.slice(0, more).map((d, i) => (
                  // Each design "develops" like a photo print as it scrolls in.
                  <motion.button
                    key={d.src}
                    type="button"
                    data-cursor={d.video ? "Play" : "View"}
                    aria-label={d.video ? `Play ${d.label || tab.label} video ${i + 1}` : `Open ${tab.label} work ${i + 1}`}
                    onClick={(e) => openLightbox(gallery, i, e.currentTarget)}
                    initial={reduce ? false : { opacity: 0, y: 50, filter: "sepia(1) brightness(0.35) blur(8px)" }}
                    whileInView={{ opacity: 1, y: 0, filter: "sepia(0) brightness(1) blur(0px)" }}
                    viewport={{ once: true, margin: "0px 0px -8% 0px" }}
                    transition={{ duration: 1.1, delay: (i % 3) * 0.1, ease: [0.16, 1, 0.3, 1] }}
                    className="group relative mb-3 block w-full break-inside-avoid overflow-hidden rounded-[10px] md:mb-4"
                  >
                    {d.preview ? (
                      <>
                        <span className="block" style={{ aspectRatio: `${d.w}/${d.h}` }}>
                          <LoopVideo src={d.preview} poster={d.src} className="h-full w-full object-cover transition-transform duration-700 ease-expo group-hover:scale-[1.04]" />
                        </span>
                        {d.label && <span className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-coal/85 to-transparent px-3 pb-2.5 pt-10 text-left text-[14px] font-medium text-white">
                          {d.label}
                        </span>}
                      </>
                    ) : (
                    <Image
                      src={d.src}
                      alt={`${tab.label} work ${i + 1}`}
                      width={d.w}
                      height={d.h}
                      sizes="(max-width: 768px) 50vw, 360px"
                      className="h-auto w-full transition-transform duration-700 ease-expo group-hover:scale-[1.04]"
                    />
                    )}
                  </motion.button>
                ))}
              </div>
              {more < gallery.length && (
                <div className="mt-8 flex justify-center">
                  <button
                    type="button"
                    onClick={() => setMore((m) => m + 12)}
                    className="rounded-full border-[1.5px] border-cream px-6 py-2.5 text-[15px] text-cream transition-colors hover:bg-cream hover:text-bordo"
                  >
                    Show more ({gallery.length - more})
                  </button>
                </div>
              )}
            </motion.div>
          ) : (
          <motion.div
            key={active}
            role="tabpanel"
            aria-label={tab.label}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className={cn("mt-10 grid gap-4 md:mt-12", small ? "grid-cols-2 md:grid-cols-4" : "md:grid-cols-2")}
          >
            {shown.map((p) => (
              <Card key={p.slug} p={p} ratio={tab.ratio} small={small} />
            ))}
            {Array.from({ length: empty }).map((_, i) => (
              <Slot key={`slot-${i}`} tab={tab} n={shown.length + i + 1} small={small} />
            ))}
          </motion.div>
          )}
        </AnimatePresence>

        <div className="mt-12 flex justify-center">
          <Link
            href="/contact"
            className="group inline-flex h-12 items-center gap-3 rounded-full bg-bordo px-6 text-[19px] text-white transition-colors hover:bg-cream hover:text-bordo"
          >
            Let&apos;s Connect
            <ArrowUpRight className="h-5 w-5 transition-transform duration-300 group-hover:rotate-45" />
          </Link>
        </div>
      </div>
    </section>
  );
}
