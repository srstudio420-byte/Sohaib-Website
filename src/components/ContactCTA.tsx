"use client";

import Link from "next/link";
import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { personal } from "@/data/personal";
import { RevealLines } from "./ui/Reveal";

/** Full-bleed bordo call-to-action band, used on every page. */
export default function ContactCTA({ compact: _compact = false }: { compact?: boolean }) {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "start start"] });
  const inset = useTransform(scrollYProgress, [0, 0.7], reduce ? ["0%", "0%"] : ["6%", "0%"]);
  const radius = useTransform(scrollYProgress, [0, 0.7], reduce ? ["0px", "0px"] : ["48px", "0px"]);
  const clipPath = useTransform([inset, radius], ([i, r]) => `inset(0% ${i} round ${r})`);

  return (
    <section ref={ref} aria-labelledby="cta-title" className="bg-white">
      <motion.div style={{ clipPath }} className="flex min-h-[100svh] flex-col items-center justify-center bg-bordo px-5 py-24 text-center">
        <h2 id="cta-title" className="text-[clamp(2.8rem,7vw,6.4rem)] font-semibold leading-[0.98] tracking-[-0.045em] text-cream">
          <RevealLines lines={personal.contact.heading} />
        </h2>
        <p className="mt-6 max-w-xl text-[clamp(1.05rem,1.6vw,1.45rem)] leading-snug text-cream/85">
          {personal.contact.subheading}
          <br className="max-sm:hidden" /> Tell me about your shoot, campaign, brand or store.
        </p>
        <Link
          href="/contact"
          className="group mt-9 inline-flex h-12 items-center gap-3 rounded-full bg-cream px-6 text-[19px] text-bordo transition-colors hover:bg-black hover:text-cream"
        >
          Let&apos;s Connect
          <ArrowUpRight className="h-5 w-5 transition-transform duration-300 group-hover:rotate-45" />
        </Link>
      </motion.div>
    </section>
  );
}
