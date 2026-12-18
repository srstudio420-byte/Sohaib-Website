import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { featuredDesigns } from "@/data/personal";
import Media from "../ui/Media";
import Reveal from "../ui/Reveal";

export default function FeaturedDesigns() {
  return (
    <section aria-labelledby="fd-title" className="bg-black pb-24 md:pb-32">
      <div className="mx-auto max-w-[1080px] px-5">
        <h2 id="fd-title" className="mb-10 text-center text-[clamp(1.8rem,3.4vw,3rem)] font-semibold tracking-[-0.04em] text-white">
          {featuredDesigns.title}
        </h2>
        <div className="grid gap-5 md:grid-cols-2">
          {featuredDesigns.images.map((src, i) => (
            <Reveal key={i} delay={i * 0.1}>
              <Media
                src={src}
                alt={`${featuredDesigns.title} ${i + 1}`}
                label={`Design ${i + 1}`}
                hint="featuredDesigns in personal.ts"
                ratio="4/3"
                className="rounded-[10px]"
                sizes="(max-width: 768px) 100vw, 520px"
              />
            </Reveal>
          ))}
        </div>
        <div className="mt-12 flex justify-center">
          <Link
            href={featuredDesigns.link.href}
            className="group inline-flex h-12 items-center gap-3 rounded-full border-2 border-white/80 px-6 text-[17px] text-white transition-colors hover:border-orange hover:bg-orange"
          >
            {featuredDesigns.link.label}
            <ArrowUpRight className="h-5 w-5 transition-transform duration-300 group-hover:rotate-45" />
          </Link>
        </div>
      </div>
    </section>
  );
}
