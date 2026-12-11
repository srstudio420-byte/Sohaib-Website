import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { Skill } from "@/data/skills";
import { pad } from "@/lib/utils";
import Reveal from "./ui/Reveal";

/** Index tile linking to a skill's dedicated page. */
export default function SkillCard({ skill, index }: { skill: Skill; index: number }) {
  return (
    <Reveal as="li" delay={(index % 3) * 0.06} className="bg-black">
      <Link
        href={`/skills/${skill.slug}`}
        className="group relative flex h-full min-h-[300px] flex-col justify-between overflow-hidden p-8 transition-colors duration-700 hover:bg-coal md:p-10"
      >
        <span className="flex items-center justify-between font-display text-[12px] tracking-widest text-ash">
          {pad(index + 1)}
          <ArrowUpRight className="h-5 w-5 text-white transition-transform duration-500 ease-expo group-hover:-translate-y-1 group-hover:translate-x-1" />
        </span>
        <span
          className="display text-outline pointer-events-none absolute -right-2 top-6 text-[9rem] leading-none opacity-0 transition-opacity duration-700 group-hover:opacity-40"
          aria-hidden
        >
          {pad(index + 1)}
        </span>
        <span className="relative">
          <span className="display block text-4xl">{skill.title}</span>
          <span className="mt-3 block text-[14px] text-mist">{skill.tagline}</span>
        </span>
      </Link>
    </Reveal>
  );
}
