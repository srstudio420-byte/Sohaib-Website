import Link from "next/link";
import { navigation, personal } from "@/data/personal";
import { skills } from "@/data/skills";
import { socialLinks } from "@/data/social-links";
import Logo from "./ui/Logo";

export default function Footer() {
  return (
    <footer className="border-t border-graphite/70 pb-10 pt-20">
      <div className="container-x">
        <div className="grid gap-12 md:grid-cols-12">
          <div className="md:col-span-4">
            <Logo />
            <p className="mt-6 max-w-xs text-[14px] leading-relaxed text-ash">{personal.hero.description}</p>
          </div>
          <nav aria-label="Footer" className="md:col-span-2">
            <p className="eyebrow mb-5">Menu</p>
            <ul className="space-y-2.5">
              {navigation.map((n) => (
                <li key={n.href}>
                  <Link href={n.href} className="text-[14px] text-mist transition-colors hover:text-white">
                    {n.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <nav aria-label="Skills" className="md:col-span-4">
            <p className="eyebrow mb-5">Skills</p>
            <ul className="grid grid-cols-2 gap-x-6 gap-y-2.5">
              {skills.map((s) => (
                <li key={s.slug}>
                  <Link href={`/skills/${s.slug}`} className="text-[14px] text-mist transition-colors hover:text-white">
                    {s.title}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <div className="md:col-span-2">
            <p className="eyebrow mb-5">Connect</p>
            <ul className="space-y-2.5">
              {socialLinks.map((s) => (
                <li key={s.id}>
                  <a href={s.href} target="_blank" rel="noreferrer" className="text-[14px] text-mist transition-colors hover:text-white">
                    {s.label}
                  </a>
                </li>
              ))}
              <li>
                <a href={`mailto:${personal.email}`} className="text-[14px] text-mist transition-colors hover:text-white">
                  Email
                </a>
              </li>
            </ul>
          </div>
        </div>

        <p className="display mt-20 select-none text-center text-[clamp(3rem,16vw,15rem)] uppercase leading-[0.8] text-coal" aria-hidden>
          {personal.name}
        </p>

        <div className="mt-10 flex flex-col justify-between gap-4 border-t border-graphite/70 pt-6 text-[12px] text-ash sm:flex-row">
          <p>
            © {new Date().getFullYear()} {personal.name}. All rights reserved.
          </p>
          <p>{personal.location}</p>
        </div>
      </div>
    </footer>
  );
}
