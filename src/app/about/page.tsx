import type { Metadata } from "next";
import { personal } from "@/data/personal";
import AboutStory from "@/components/about/AboutStory";
import { StrengthsBand, ToolMarquee } from "@/components/about/AboutExtras";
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
 * 2. Services I offer, 3. strengths band, 4. toolkit marquee, 5. contact CTA.
 * Text: src/data/about.ts, src/data/experience.ts, src/data/personal.ts
 */
export default function AboutPage() {
  return (
    <>
      <AboutStory />
      <ServiceStack />
      <StrengthsBand />
      <ToolMarquee />
      <ContactCTA compact />
    </>
  );
}
