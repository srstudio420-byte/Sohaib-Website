"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import { ArrowUpRight } from "lucide-react";
import { gsap } from "@/lib/gsap";
import { personal } from "@/data/personal";

/** Centred statement; each word pulls into focus as it scrolls into place. */
export default function IntroStatement() {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        "[data-w]",
        { opacity: 0.12, filter: "blur(7px)" },
        { opacity: 1, filter: "blur(0px)", stagger: 0.05, ease: "none", scrollTrigger: { trigger: el, start: "top 80%", end: "center 45%", scrub: 0.4 } },
      );
      gsap.from("[data-more]", { y: 20, opacity: 0, duration: 0.9, ease: "expo.out", scrollTrigger: { trigger: el, start: "center 60%" } });
    }, el);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={ref} aria-label="Introduction" className="flex min-h-[80svh] flex-col items-center justify-center bg-white px-5 py-24">
      <p className="max-w-[1000px] text-center text-[clamp(1.15rem,1.95vw,1.75rem)] leading-[1.45] text-black">
        {personal.statement.split(" ").map((w, i) => (
          <span key={i} data-w className="inline-block whitespace-pre">
            {w}{" "}
          </span>
        ))}
      </p>
      <Link
        data-more
        href="/about"
        className="group mt-7 inline-flex h-[52px] items-center gap-2 rounded-full bg-bordo px-6 text-[17px] text-white transition-colors hover:bg-black"
      >
        More About Me
        <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:rotate-45" />
      </Link>
    </section>
  );
}
