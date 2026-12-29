import type { Metadata } from "next";
import { personal } from "@/data/personal";
import AboutStory from "@/components/about/AboutStory";
import { SkillBars, StrengthsBand, ToolMarquee } from "@/components/about/AboutExtras";
import ServiceStack from "@/components/about/ServiceStack";
import ContactCTA from "@/components/ContactCTA";

export const metadata: Metadata = {
  title: "About",
  description: personal.intro.lead,
  alternates: { canonical: "/about" },
};

/**
 * ABOUT PAGE
 * 1. AboutStory: green opening with the giant name, then a pinned photo with
 *    story blocks passing on either side (intro, process, current role,
 *    numbers, values, journey, closing).
 * 2. Skill bars, 3. services I offer, 4. strengths band, 5. toolkit marquee, 6. contact CTA.
 * Text: src/data/about.ts, src/data/experience.ts, src/data/personal.ts
 */
export default function AboutPage() {
  return (
    <>
      <AboutStory />
      <SkillBars />
      <ServiceStack />
      <StrengthsBand />
      <ToolMarquee />
      <ContactCTA compact />
    </>
  );
}
