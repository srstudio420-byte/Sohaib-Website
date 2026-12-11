import { featuredProjects } from "@/data/projects";
import ProjectCard from "../ProjectCard";
import SectionHeading from "../SectionHeading";
import ButtonLink from "../ui/Button";

// Asymmetric editorial layout (desktop). Cycles if you add more projects.
const layout = [
  { cls: "md:col-span-7", ratio: "4/3" },
  { cls: "md:col-span-4 md:col-start-9 md:mt-40", ratio: "4/5" },
  { cls: "md:col-span-5", ratio: "4/5" },
  { cls: "md:col-span-6 md:col-start-7 md:mt-28", ratio: "16/10" },
  { cls: "md:col-span-4", ratio: "1/1" },
  { cls: "md:col-span-4 md:mt-24", ratio: "4/5" },
  { cls: "md:col-span-4", ratio: "3/4" },
  { cls: "md:col-span-8 md:col-start-3", ratio: "16/9" },
];

export default function FeaturedProjects() {
  const items = featuredProjects();
  return (
    <section id="projects" className="scroll-mt-24 py-28 md:py-40" aria-labelledby="works-title">
      <div className="container-x">
        <SectionHeading
          index="03"
          eyebrow="Featured Projects"
          title={<span id="works-title">Selected Works.</span>}
          intro="Photography, videography, design, brand identity, content, motion, AI visuals and e-commerce. Each slot below is ready for a real project."
          align="split"
        />
        <div className="grid grid-cols-1 gap-x-8 gap-y-16 md:grid-cols-12 md:gap-y-24">
          {items.map((p, i) => {
            const l = layout[i % layout.length];
            return (
              <ProjectCard
                key={p.slug}
                project={p}
                index={i}
                ratio={l.ratio}
                className={l.cls}
                sizes="(max-width: 768px) 100vw, 60vw"
              />
            );
          })}
        </div>
        <div className="mt-24 flex justify-center">
          <ButtonLink href="/projects" variant="ghost">
            View All Projects
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}
