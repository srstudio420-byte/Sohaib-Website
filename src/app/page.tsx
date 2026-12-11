import Hero from "@/components/Hero";
import Statement from "@/components/home/Statement";
import AboutIntro from "@/components/home/AboutIntro";
import SkillTabs from "@/components/SkillTabs";
import FeaturedProjects from "@/components/home/FeaturedProjects";
import ExperienceTimeline from "@/components/ExperienceTimeline";
import ToolsGrid from "@/components/ToolsGrid";
import Statistics from "@/components/Statistics";
import Process from "@/components/home/Process";
import ContactCTA from "@/components/ContactCTA";
import SectionHeading from "@/components/SectionHeading";

export default function HomePage() {
  return (
    <>
      <Hero />
      <AboutIntro />
      <SkillTabs />
      <Statement />
      <FeaturedProjects />

      <section id="experience" className="scroll-mt-24 border-t border-graphite/60 py-28 md:py-40" aria-labelledby="exp-title">
        <div className="container-x">
          <SectionHeading
            index="04"
            eyebrow="Professional Experience"
            title={<span id="exp-title">The Journey<br /><span className="text-outline">So Far.</span></span>}
            align="split"
            intro="Brands built, teams led and creative work delivered, across agencies, freelance work and my own ventures."
          />
          <ExperienceTimeline />
        </div>
      </section>

      <section className="py-28 md:py-40" aria-labelledby="tools-title">
        <div className="container-x">
          <SectionHeading
            index="05"
            eyebrow="Tools & Software"
            title={<span id="tools-title">The Toolkit.</span>}
            align="split"
            intro="The software behind the work, from design and editing to AI production and e-commerce."
          />
          <ToolsGrid />
        </div>
      </section>

      <section className="py-20 md:py-28" aria-label="Achievements">
        <div className="container-x">
          <p className="eyebrow mb-10 flex items-center gap-4">
            <span className="text-white">06</span>
            <span className="h-px w-10 bg-graphite" aria-hidden />
            In Numbers
          </p>
          <Statistics />
        </div>
      </section>

      <Process />
      <ContactCTA />
    </>
  );
}
