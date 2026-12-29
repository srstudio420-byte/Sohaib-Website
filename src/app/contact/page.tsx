import type { Metadata } from "next";
import { personal } from "@/data/personal";
import { socialLinks } from "@/data/social-links";
import ConnectPicker from "@/components/ConnectPicker";
import { RevealLines } from "@/components/ui/Reveal";

export const metadata: Metadata = {
  title: "Contact",
  description: "Start a project on WhatsApp or Instagram: design, commercial shoots, videography, editing, digital marketing and AI videos.",
  alternates: { canonical: "/contact" },
};

/** Contact happens on WhatsApp and Instagram only. Number and account: src/data/personal.ts */
export default function ContactPage() {
  return (
    <section className="pb-24 pt-28 md:pb-32 md:pt-32">
      <div className="container-x">
        <h1 className="text-[clamp(3rem,8.4vw,8.6rem)] font-semibold leading-[0.95] tracking-[-0.055em] text-cream">
          <RevealLines lines={["Let's talk about it."]} animateOnMount delay={0.3} />
        </h1>
        <p className="mb-8 mt-5 max-w-[44em] text-[17px] leading-relaxed text-white/85 md:mb-10 md:text-[20px]">{personal.contact.intro}</p>
        <ConnectPicker />
        <div className="mt-14 flex flex-wrap items-center justify-between gap-x-10 gap-y-4 border-t border-graphite pt-6 text-[15px] text-mist">
          <p>{personal.location}</p>
          <ul className="flex flex-wrap gap-x-7 gap-y-2">
            {socialLinks.map((s) => (
              <li key={s.id}>
                <a href={s.href} target="_blank" rel="noreferrer" className="transition-colors hover:text-cream">
                  {s.label} ↗
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
