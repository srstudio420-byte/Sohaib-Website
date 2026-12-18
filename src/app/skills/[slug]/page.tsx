import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { getSkill, getSkillNeighbours, skillIndex, skills } from "@/data/skills";
import { getProjectsForSkill } from "@/data/projects";
import { getTool } from "@/data/tools";
import SkillHero from "@/components/skill/SkillHero";
import SectionHeading from "@/components/SectionHeading";
import ProjectCard from "@/components/ProjectCard";
import ContactCTA from "@/components/ContactCTA";
import Media from "@/components/ui/Media";
import Reveal from "@/components/ui/Reveal";
import ButtonLink from "@/components/ui/Button";
import { pad } from "@/lib/utils";

export function generateStaticParams() {
  return skills.map((s) => ({ slug: s.slug }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const skill = getSkill(slug);
  if (!skill) return {};
  return {
    title: `${skill.title} — ${skill.tagline}`,
    description: skill.summary,
    alternates: { canonical: `/skills/${skill.slug}` },
    openGraph: { title: `${skill.title} — ${skill.tagline}`, description: skill.summary },
  };
}

const galleryRatios = ["4/5", "1/1", "3/4", "16/10", "4/5", "3/2", "1/1", "4/5"];

export default async function SkillPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const skill = getSkill(slug);
  if (!skill) notFound();

  const index = skillIndex(skill.slug);
  const { prev, next } = getSkillNeighbours(skill.slug);
  const related = skill.related.map((r) => getSkill(r)!).filter(Boolean);
  const projects = getProjectsForSkill(skill.slug);
  const gallery = Array.from({ length: Math.max(8, skill.media.gallery.length) }, (_, i) => skill.media.gallery[i] ?? "");
  const isVideo = ["videography", "video-editing", "motion-graphics"].includes(skill.slug);

  return (
    <>
      <SkillHero skill={skill} index={index} total={skills.length} />

      {/* Introduction + tools */}
      <section className="border-t border-graphite/60 py-24 md:py-36" aria-labelledby="intro-h">
        <div className="container-x grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <p className="eyebrow mb-6">Introduction</p>
            <h2 id="intro-h" className="display text-[clamp(2rem,4vw,3.5rem)]">
              About {skill.title}
            </h2>
          </div>
          <div className="space-y-6 lg:col-span-5">
            {skill.description.map((p, i) => (
              <Reveal key={i} delay={i * 0.08}>
                <p className={i === 0 ? "text-lg leading-relaxed text-white/90 md:text-xl" : "text-[15px] leading-[1.85] text-mist"}>{p}</p>
              </Reveal>
            ))}
          </div>
          <div className="lg:col-span-3">
            <p className="eyebrow mb-6">Tools & Software</p>
            <ul className="space-y-3">
              {skill.tools.map((t) => {
                const tool = getTool(t);
                return (
                  <li key={t} className="flex items-center gap-4 border-t border-graphite pt-3">
                    <span className="grid h-10 w-10 place-items-center rounded-[9px] border border-graphite font-display text-[14px]">
                      {tool.mark}
                    </span>
                    <span>
                      <span className="block text-[14px]">{tool.name}</span>
                      <span className="block text-[12px] text-ash">{tool.use}</span>
                    </span>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      </section>

      {/* Capabilities */}
      <section className="py-24 md:py-36" aria-labelledby="cap-h">
        <div className="container-x">
          <SectionHeading index="01" eyebrow="Capabilities" title={<span id="cap-h">{skill.capabilitiesTitle}</span>} />
          <ul className="border-t border-graphite">
            {skill.capabilities.map((c, i) => (
              <Reveal as="li" key={c.title} delay={i * 0.05} className="group border-b border-graphite">
                <div className="grid gap-4 py-8 transition-colors duration-500 md:grid-cols-12 md:items-center md:py-10">
                  <span className="font-display text-[12px] tracking-widest text-ash md:col-span-1">{pad(i + 1)}</span>
                  <h3 className="display text-[clamp(1.7rem,3.6vw,3.25rem)] transition-transform duration-700 ease-expo group-hover:translate-x-3 md:col-span-6">
                    {c.title}
                  </h3>
                  <p className="text-[15px] leading-relaxed text-mist md:col-span-4 md:col-start-9">{c.text}</p>
                </div>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      {/* Workflow */}
      {skill.workflow && (
        <section className="py-24 md:py-32" aria-labelledby="wf-h">
          <div className="container-x">
            <SectionHeading index="02" eyebrow="Workflow" title={<span id="wf-h">How It Comes Together.</span>} />
            <ol className="grid gap-px border border-graphite bg-graphite sm:grid-cols-2 lg:grid-cols-4">
              {skill.workflow.map((w, i) => (
                <Reveal as="li" key={w.title} delay={i * 0.07} className="bg-black p-8 md:p-10">
                  <span className="display text-outline text-6xl">{pad(i + 1)}</span>
                  <h3 className="mt-8 font-display text-lg uppercase tracking-[0.12em]">{w.title}</h3>
                  <p className="mt-3 text-[14px] leading-relaxed text-mist">{w.text}</p>
                </Reveal>
              ))}
            </ol>
          </div>
        </section>
      )}

      {/* Featured projects */}
      <section id="work" className="scroll-mt-24 py-24 md:py-36" aria-labelledby="fp-h">
        <div className="container-x">
          <SectionHeading
            index="03"
            eyebrow="Featured Projects"
            title={<span id="fp-h">{skill.title} Projects.</span>}
            align="split"
            intro="Project slots linked to this discipline. Add real work in src/data/projects.ts and tag it with this skill."
          />
          {projects.length ? (
            <div className="grid gap-x-8 gap-y-16 md:grid-cols-2">
              {projects.map((p, i) => (
                <ProjectCard key={p.slug} project={p} index={i} ratio={i % 2 ? "4/5" : "4/3"} className={i % 2 ? "md:mt-24" : ""} />
              ))}
            </div>
          ) : (
            <p className="text-mist">Projects for this skill will appear here.</p>
          )}
          <div className="mt-16">
            <ButtonLink href={`/projects?category=${skill.projectCategory}`} variant="ghost">
              View all {skill.title} work
            </ButtonLink>
          </div>
        </div>
      </section>

      {/* Gallery */}
      <section id="gallery" className="scroll-mt-24 py-24 md:py-36" aria-labelledby="gal-h">
        <div className="container-x">
          <SectionHeading index="04" eyebrow="Gallery" title={<span id="gal-h">{skill.galleryTitle}.</span>} />
          <div className="columns-2 gap-3 md:columns-3 md:gap-5 lg:columns-4">
            {gallery.map((src, i) => (
              <Reveal key={i} delay={(i % 4) * 0.06} className="mb-3 break-inside-avoid md:mb-5">
                <Media
                  src={src}
                  alt={`${skill.title} gallery ${i + 1}`}
                  label={`Gallery ${pad(i + 1)}`}
                  hint={i === 0 ? `media.gallery in skills.ts` : undefined}
                  ratio={galleryRatios[i % galleryRatios.length]}
                  kind={isVideo && i % 3 === 0 ? "video" : "image"}
                  sizes="(max-width: 768px) 50vw, 25vw"
                />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Extra list (e.g. equipment) */}
      {skill.extra && (
        <section className="py-20 md:py-28" aria-labelledby="ex-h">
          <div className="container-x grid gap-10 border-t border-graphite pt-16 lg:grid-cols-12">
            <h2 id="ex-h" className="display text-[clamp(2rem,4vw,3.5rem)] lg:col-span-5">
              {skill.extra.title}
            </h2>
            <ul className="grid gap-px border border-graphite bg-graphite sm:grid-cols-2 lg:col-span-7">
              {skill.extra.items.map((it, i) => (
                <li key={it} className="flex items-center gap-5 bg-black p-6">
                  <span className="font-display text-[11px] text-ash">{pad(i + 1)}</span>
                  <span className="text-[15px] text-mist">{it}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      {/* Related skills */}
      <section className="py-24 md:py-32" aria-labelledby="rel-h">
        <div className="container-x">
          <p className="eyebrow mb-10" id="rel-h">
            Related Skills
          </p>
          <ul className="grid gap-px border border-graphite bg-graphite md:grid-cols-3">
            {related.map((r) => (
              <li key={r.slug}>
                <Link href={`/skills/${r.slug}`} className="group flex h-full flex-col justify-between gap-16 bg-black p-8 transition-colors duration-500 hover:bg-coal md:p-10">
                  <span className="flex justify-between font-display text-[12px] tracking-widest text-ash">
                    {skillIndex(r.slug)}
                    <ArrowUpRight className="h-5 w-5 text-white transition-transform duration-500 ease-expo group-hover:-translate-y-1 group-hover:translate-x-1" />
                  </span>
                  <span>
                    <span className="display block text-3xl md:text-4xl">{r.title}</span>
                    <span className="mt-3 block text-[14px] text-mist">{r.tagline}</span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Prev / next */}
      <nav aria-label="Skill navigation" className="border-y border-graphite/70">
        <div className="container-x grid md:grid-cols-2">
          <Link href={`/skills/${prev.slug}`} className="group flex items-center gap-6 border-b border-graphite/70 py-10 md:border-b-0 md:border-r md:py-14">
            <ArrowLeft className="h-6 w-6 shrink-0 transition-transform duration-500 ease-expo group-hover:-translate-x-2" />
            <span>
              <span className="eyebrow block">Previous</span>
              <span className="display mt-2 block text-[clamp(1.8rem,4vw,3.5rem)] text-mist transition-colors group-hover:text-white">{prev.title}</span>
            </span>
          </Link>
          <Link href={`/skills/${next.slug}`} className="group flex items-center justify-end gap-6 py-10 text-right md:py-14">
            <span>
              <span className="eyebrow block">Next</span>
              <span className="display mt-2 block text-[clamp(1.8rem,4vw,3.5rem)] text-mist transition-colors group-hover:text-white">{next.title}</span>
            </span>
            <ArrowRight className="h-6 w-6 shrink-0 transition-transform duration-500 ease-expo group-hover:translate-x-2" />
          </Link>
        </div>
      </nav>

      <ContactCTA compact />
    </>
  );
}
