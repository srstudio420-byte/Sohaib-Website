import type { Metadata } from "next";
import { Suspense } from "react";
import SectionHeading from "@/components/SectionHeading";
import ProjectGallery from "@/components/ProjectGallery";
import ContactCTA from "@/components/ContactCTA";

export const metadata: Metadata = {
  title: "Projects",
  description: "Portfolio of photography, videography, graphic design, content creation, motion graphics, AI content and e-commerce work.",
  alternates: { canonical: "/projects" },
};

export default function ProjectsPage() {
  return (
    <>
      <section className="pb-24 pt-36 md:pb-36 md:pt-48">
        <div className="container-x">
          <SectionHeading
            as="h1"
            eyebrow="Portfolio"
            title={<>The Work.<br /><span className="text-outline">An Exhibition.</span></>}
            align="split"
            intro="Browse by discipline. Every project here is managed from one file: src/data/projects.ts."
          />
          <Suspense fallback={<div className="h-96" />}>
            <ProjectGallery />
          </Suspense>
        </div>
      </section>
      <ContactCTA compact />
    </>
  );
}
