import type { Metadata } from "next";
import { personal } from "@/data/personal";
import { socialLinks } from "@/data/social-links";
import ContactForm from "@/components/ContactForm";
import Reveal, { RevealLines } from "@/components/ui/Reveal";

export const metadata: Metadata = {
  title: "Contact",
  description: "Start a project: photography, videography, content, design, AI content or e-commerce.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <section className="pb-28 pt-36 md:pb-40 md:pt-48">
      <div className="container-x">
        <p className="eyebrow mb-8 flex items-center gap-4">
          <span className="h-px w-10 bg-white" aria-hidden />
          Contact
        </p>
        <h1 className="display text-[clamp(2.8rem,9vw,9.5rem)] uppercase">
          <RevealLines lines={["Let's create", "something"]} animateOnMount delay={0.3} />
          <RevealLines lines={["meaningful."]} animateOnMount delay={0.48} lineClassName="block text-outline" />
        </h1>

        <div className="mt-20 grid gap-16 lg:mt-28 lg:grid-cols-12 lg:gap-10">
          <aside className="space-y-12 lg:col-span-4">
            <Reveal>
              <p className="text-lg leading-relaxed text-white/90">{personal.contact.intro}</p>
            </Reveal>
            <Reveal delay={0.08}>
              <p className="eyebrow mb-3">Email</p>
              <a href={`mailto:${personal.email}`} className="text-xl transition-colors hover:text-mist md:text-2xl">
                {personal.email}
              </a>
            </Reveal>
            {personal.phone && (
              <Reveal delay={0.11}>
                <p className="eyebrow mb-3">Phone / WhatsApp</p>
                <a href={`tel:${personal.phone.replace(/[^0-9+]/g, "")}`} className="text-xl transition-colors hover:text-mist md:text-2xl">
                  {personal.phone}
                </a>
              </Reveal>
            )}
            <Reveal delay={0.14}>
              <p className="eyebrow mb-4">Social</p>
              <ul className="border-t border-graphite">
                {socialLinks.map((s) => (
                  <li key={s.id} className="border-b border-graphite">
                    <a href={s.href} target="_blank" rel="noreferrer" className="group flex items-center justify-between py-4">
                      <span className="text-[15px]">{s.label}</span>
                      <span className="text-[13px] text-ash transition-colors group-hover:text-white">{s.handle} ↗</span>
                    </a>
                  </li>
                ))}
              </ul>
            </Reveal>
            <Reveal delay={0.2}>
              <p className="eyebrow mb-3">Based</p>
              <p className="text-[15px] text-mist">{personal.location}</p>
            </Reveal>
          </aside>
          <div className="lg:col-span-7 lg:col-start-6">
            <ContactForm />
          </div>
        </div>
      </div>
    </section>
  );
}
