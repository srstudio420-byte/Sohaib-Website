import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { personal, quickLinks } from "@/data/personal";
import { skills } from "@/data/skills";
import { socialLinks } from "@/data/social-links";

export default function Footer() {
  return (
    <footer className="bg-black pb-8 pt-20 text-white">
      <div className="mx-auto max-w-[1240px] px-5 md:px-10">
        <div className="grid gap-12 md:grid-cols-12">
          <div className="md:col-span-5">
            <p className="text-[clamp(2.2rem,4vw,3.4rem)] font-semibold leading-none tracking-[-0.045em]">{personal.firstName}</p>
            <p className="mt-4 max-w-sm text-[15px] leading-relaxed text-white/55">{personal.role}</p>
            <a href={`mailto:${personal.email}`} className="group mt-8 inline-flex items-center gap-2 text-lg transition-colors hover:text-orange">
              {personal.email}
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:rotate-45" />
            </a>
          </div>
          <nav aria-label="Quick links" className="md:col-span-2">
            <p className="mb-5 text-[13px] uppercase tracking-[0.2em] text-white/40">Quick Links</p>
            <ul className="space-y-2.5">
              {quickLinks.map((n) => (
                <li key={n.href}>
                  <Link href={n.href} className="text-[15px] text-white/75 transition-colors hover:text-orange">
                    {n.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <nav aria-label="Skills" className="md:col-span-3">
            <p className="mb-5 text-[13px] uppercase tracking-[0.2em] text-white/40">Skills</p>
            <ul className="grid grid-cols-2 gap-x-4 gap-y-2.5 md:grid-cols-1">
              {skills.map((s) => (
                <li key={s.slug}>
                  <Link href={`/skills/${s.slug}`} className="text-[15px] text-white/75 transition-colors hover:text-orange">
                    {s.title}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <div className="md:col-span-2">
            <p className="mb-5 text-[13px] uppercase tracking-[0.2em] text-white/40">Socials</p>
            <ul className="space-y-2.5">
              {socialLinks.map((s) => (
                <li key={s.id}>
                  <a href={s.href} target="_blank" rel="noreferrer" className="text-[15px] text-white/75 transition-colors hover:text-orange">
                    {s.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <div className="mt-16 flex flex-col justify-between gap-3 border-t border-white/10 pt-6 text-[13px] text-white/45 sm:flex-row">
          <p>{personal.location}</p>
          <p>
            ©{new Date().getFullYear()} {personal.name}
          </p>
        </div>
      </div>
    </footer>
  );
}
