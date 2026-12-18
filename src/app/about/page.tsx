import type { Metadata } from "next";
import Link from "next/link";
import { personal } from "@/data/personal";
import { skills } from "@/data/skills";
import Media from "@/components/ui/Media";
import Reveal, { RevealLines } from "@/components/ui/Reveal";
import SectionHeading from "@/components/SectionHeading";
import ExperienceTimeline from "@/components/ExperienceTimeline";
import ToolsGrid from "@/components/ToolsGrid";
import Statistics from "@/components/Statistics";
import ContactCTA from "@/components/ContactCTA";
import Process from "@/components/home/Process";
import { pad } from "@/lib/utils";

export const metadata: Metadata = {
  title: "About",
  description: personal.intro.paragraphs[0],
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  const { intro, about } = personal;
  return (
    <>
      {/* Intro */}
      <section className="pb-24 pt-36 md:pb-36 md:pt-48">
        <div className="container-x grid gap-14 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-7">
            <p className="eyebrow mb-8 flex items-center gap-4">
              <span className="h-px w-10 bg-white" aria-hidden />
              About Me
            </p>
            <h1 className="display text-[clamp(2.8rem,7vw,7.5rem)]">
              <RevealLines lines={["Creative Director.", "Content Creator."]} animateOnMount delay={0.3} />
            </h1>
            <Reveal delay={0.4}>
              <p className="mt-12 max-w-xl text-lg leading-relaxed text-white/90 md:text-2xl">{intro.lead}</p>
            </Reveal>
          </div>
          <div className="lg:col-span-4 lg:col-start-9">
            <Reveal delay={0.2}>
              {/* ABOUT PHOTOGRAPH — personal.aboutPortrait (falls back to personal.portrait) */}
              <Media
                src={personal.aboutPortrait || personal.portrait}
                alt={`Portrait of ${personal.name}`}
                label="Your photograph"
                hint="/public/images/profile/about.jpg"
                ratio="3/4"
                priority
                sizes="(max-width: 1024px) 100vw, 33vw"
              />
            </Reveal>
          </div>
        </div>
      </section>

      {/* Background */}
      <section className="border-t border-graphite/60 py-24 md:py-36">
        <div className="container-x grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <p className="eyebrow mb-6">Professional Background</p>
            <h2 className="display text-[clamp(2rem,4vw,3.5rem)]">{about.heading}</h2>
          </div>
          <div className="space-y-6 lg:col-span-6 lg:col-start-7">
            {intro.paragraphs.map((p, i) => (
              <Reveal key={i} delay={i * 0.08}>
                <p className="text-[16px] leading-[1.85] text-mist md:text-lg">{p}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Philosophy */}
      <section className="py-24 md:py-36" aria-labelledby="phil-h">
        <div className="container-x">
          <SectionHeading eyebrow={about.philosophyHeading} title={<span id="phil-h">What Guides the Work.</span>} />
          <ol className="grid gap-px border border-graphite bg-graphite md:grid-cols-3">
            {about.philosophy.map((p, i) => (
              <Reveal as="li" key={p.title} delay={i * 0.08} className="bg-black p-8 md:p-12">
                <span className="display text-outline text-7xl">{pad(i + 1)}</span>
                <h3 className="mt-10 text-2xl font-medium">{p.title}</h3>
                <p className="mt-4 text-[15px] leading-relaxed text-mist">{p.text}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      {/* Experience */}
      <section className="py-24 md:py-36" aria-labelledby="xp-h">
        <div className="container-x">
          <SectionHeading eyebrow="Experience" title={<span id="xp-h">Experience Timeline.</span>} />
          <ExperienceTimeline />
        </div>
      </section>

      {/* Skills overview */}
      <section className="py-24 md:py-36" aria-labelledby="sk-h">
        <div className="container-x">
          <SectionHeading eyebrow="Skills Overview" title={<span id="sk-h">Disciplines.</span>} />
          <ul className="border-t border-graphite">
            {skills.map((s, i) => (
              <li key={s.slug} className="border-b border-graphite">
                <Link href={`/skills/${s.slug}`} className="group grid items-center gap-2 py-6 md:grid-cols-12 md:py-7">
                  <span className="font-display text-[12px] tracking-widest text-ash md:col-span-1">{pad(i + 1)}</span>
                  <span className="display text-[clamp(1.6rem,3.2vw,2.75rem)] transition-transform duration-700 ease-expo group-hover:translate-x-3 md:col-span-5">
                    {s.title}
                  </span>
                  <span className="text-[14px] text-mist md:col-span-5 md:col-start-8">{s.tagline}</span>
                  <span className="hidden text-right text-xl transition-transform duration-500 group-hover:translate-x-1 md:col-span-1 md:block" aria-hidden>
                    →
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Tools */}
      <section className="py-24 md:py-36" aria-labelledby="tl-h">
        <div className="container-x">
          <SectionHeading eyebrow="Tools" title={<span id="tl-h">The Toolkit.</span>} />
          <ToolsGrid />
        </div>
      </section>

      {/* Achievements */}
      <section className="py-20 md:py-28" aria-label="Achievements">
        <div className="container-x">
          <p className="eyebrow mb-10">Achievements</p>
          <Statistics />
        </div>
      </section>

      <Process />
      <ContactCTA compact />
    </>
  );
}
