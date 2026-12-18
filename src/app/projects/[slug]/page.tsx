import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight } from "lucide-react";
import { categoryLabel, getProject, projects } from "@/data/projects";
import { getSkill } from "@/data/skills";
import Media from "@/components/ui/Media";
import Reveal, { RevealLines } from "@/components/ui/Reveal";
import ContactCTA from "@/components/ContactCTA";
import { pad } from "@/lib/utils";

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const p = getProject(slug);
  if (!p) return {};
  return {
    title: p.title,
    description: p.description.slice(0, 155),
    alternates: { canonical: `/projects/${p.slug}` },
    openGraph: { title: p.title, description: p.description.slice(0, 155), images: p.cover ? [p.cover] : undefined },
    robots: p.placeholder ? { index: false, follow: true } : undefined,
  };
}

export default async function ProjectPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  const i = projects.findIndex((p) => p.slug === slug);
  const next = projects[(i + 1) % projects.length];
  const gallery = Array.from({ length: Math.max(4, project.gallery.length) }, (_, k) => project.gallery[k] ?? "");
  const hint = (f: string) => (project.placeholder ? `/public/images/projects/${project.slug}/${f}` : undefined);

  const meta = [
    { k: "Category", v: project.categories.map(categoryLabel).join(", ") },
    { k: "Year", v: project.year || "Add year" },
    { k: "Client", v: project.client || "Add client" },
    { k: "Role", v: project.role || "Add your role" },
  ];

  return (
    <>
      <section className="pb-16 pt-36 md:pt-48">
        <div className="container-x">
          <Link href="/projects" className="eyebrow mb-10 inline-flex items-center gap-3 transition-colors hover:text-white">
            ← All projects
          </Link>
          <h1 className="display text-[clamp(2.8rem,8vw,8.5rem)]">
            <RevealLines lines={[project.title]} animateOnMount delay={0.3} />
          </h1>
          {project.placeholder && (
            <p className="mt-6 inline-block rounded-full border border-graphite px-4 py-1.5 font-display text-[11px] uppercase tracking-[0.2em] text-mist">
              Empty project slot — content coming soon
            </p>
          )}
          <dl className="mt-14 grid grid-cols-2 gap-px border border-graphite bg-graphite md:grid-cols-4">
            {meta.map((m) => (
              <div key={m.k} className="bg-black p-5 md:p-6">
                <dt className="eyebrow mb-2">{m.k}</dt>
                <dd className="text-[15px] text-white/90">{m.v}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="container-x">
        <Reveal>
          <Media
            src={project.cover}
            video={project.video}
            alt={`${project.title} cover`}
            label="Project cover"
            hint={hint("cover.jpg")}
            ratio="16/9"
            priority
            sizes="100vw"
          />
        </Reveal>
      </section>

      <section className="py-24 md:py-36">
        <div className="container-x grid gap-10 lg:grid-cols-12">
          <p className="eyebrow lg:col-span-3">The Project</p>
          <div className="lg:col-span-7">
            <Reveal>
              <p className="text-xl leading-relaxed text-white/90 md:text-2xl">{project.description}</p>
            </Reveal>
            <div className="mt-10 flex flex-wrap gap-2">
              {project.skills.map((s) => {
                const sk = getSkill(s);
                return sk ? (
                  <Link key={s} href={`/skills/${s}`} className="rounded-full border border-graphite px-4 py-2 text-[12px] text-mist transition-colors hover:border-white hover:text-white">
                    {sk.title}
                  </Link>
                ) : null;
              })}
            </div>
          </div>
        </div>
      </section>

      <section className="container-x grid gap-4 pb-24 md:grid-cols-2 md:gap-6 md:pb-36">
        {gallery.map((src, k) => (
          <Reveal key={k} delay={(k % 2) * 0.08} className={k % 3 === 2 ? "md:col-span-2" : ""}>
            <Media
              src={src}
              alt={`${project.title} image ${k + 1}`}
              label={`Gallery ${pad(k + 1)}`}
              hint={k === 0 ? hint("01.jpg") : undefined}
              ratio={k % 3 === 2 ? "21/9" : "4/5"}
              sizes="(max-width: 768px) 100vw, 50vw"
            />
          </Reveal>
        ))}
      </section>

      <Link href={`/projects/${next.slug}`} className="group block border-t border-graphite/70">
        <div className="container-x flex items-end justify-between gap-6 py-16 md:py-24">
          <span>
            <span className="eyebrow block">Next project</span>
            <span className="display mt-4 block text-[clamp(2.2rem,7vw,7rem)] text-mist transition-colors duration-500 group-hover:text-white">
              {next.title}
            </span>
          </span>
          <ArrowRight className="mb-4 h-10 w-10 shrink-0 transition-transform duration-700 ease-expo group-hover:translate-x-3" />
        </div>
      </Link>

      <ContactCTA compact />
    </>
  );
}
