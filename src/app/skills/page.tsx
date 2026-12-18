import type { Metadata } from "next";
import SectionHeading from "@/components/SectionHeading";
import SkillCard from "@/components/SkillCard";
import SkillTabs from "@/components/SkillTabs";
import ContactCTA from "@/components/ContactCTA";
import { skills } from "@/data/skills";

export const metadata: Metadata = {
  title: "Skills",
  description: "Ten creative disciplines, each with its own dedicated showcase page.",
  alternates: { canonical: "/skills" },
};

export default function SkillsPage() {
  return (
    <>
      <section className="pb-24 pt-36 md:pb-36 md:pt-48">
        <div className="container-x">
          <SectionHeading
            as="h1"
            eyebrow="Skills & Expertise"
            title={<>Ten Disciplines.<br /><span className="text-outline">One Vision.</span></>}
            align="split"
            intro="Every discipline has its own page with the work, tools, process and gallery."
          />
          <ul className="grid gap-px border border-graphite bg-graphite sm:grid-cols-2">
            {skills.map((s, i) => (
              <SkillCard key={s.slug} skill={s} index={i} />
            ))}
          </ul>
        </div>
      </section>
      <SkillTabs />
      <ContactCTA compact />
    </>
  );
}
