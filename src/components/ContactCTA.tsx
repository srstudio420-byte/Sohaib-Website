import { personal } from "@/data/personal";
import { socialLinks } from "@/data/social-links";
import { RevealLines } from "./ui/Reveal";
import Reveal from "./ui/Reveal";
import ButtonLink from "./ui/Button";

/** Closing call-to-action used on the homepage and every inner page. */
export default function ContactCTA({ compact = false }: { compact?: boolean }) {
  return (
    <section
      className="relative overflow-hidden border-t border-graphite/70 py-28 md:py-44"
      aria-labelledby="cta-title"
    >
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(50%_60%_at_50%_100%,#151515_0%,transparent_70%)]" />
      <div className="container-x relative">
        <Reveal>
          <p className="eyebrow mb-10 flex items-center gap-4">
            <span className="h-px w-10 bg-graphite" aria-hidden />
            Contact
          </p>
        </Reveal>
        <h2 id="cta-title" className={`display uppercase ${compact ? "text-[clamp(2.6rem,8vw,7.5rem)]" : "text-[clamp(2.8rem,10vw,10.5rem)]"}`}>
          <RevealLines lines={personal.contact.heading} />
        </h2>
        <h3 className="display text-outline mt-2 text-[clamp(1.6rem,5vw,5rem)] uppercase">
          <RevealLines lines={[personal.contact.subheading]} delay={0.2} />
        </h3>

        <div className="mt-16 grid gap-10 border-t border-graphite pt-10 md:grid-cols-12 md:items-end">
          <Reveal className="md:col-span-5">
            <p className="eyebrow mb-3">Email</p>
            <a
              href={`mailto:${personal.email}`}
              className="group inline-block text-xl transition-colors hover:text-mist md:text-3xl"
            >
              {personal.email}
              <span className="block h-px w-full origin-left scale-x-0 bg-white transition-transform duration-700 ease-expo group-hover:scale-x-100" />
            </a>
          </Reveal>
          <Reveal delay={0.08} className="md:col-span-4">
            <p className="eyebrow mb-3">Social</p>
            <ul className="flex flex-wrap gap-x-6 gap-y-2">
              {socialLinks.map((s) => (
                <li key={s.id}>
                  <a href={s.href} target="_blank" rel="noreferrer" className="text-[15px] text-mist transition-colors hover:text-white">
                    {s.label} ↗
                  </a>
                </li>
              ))}
            </ul>
          </Reveal>
          <Reveal delay={0.16} className="md:col-span-3 md:text-right">
            <ButtonLink href="/contact">Start a Project</ButtonLink>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
