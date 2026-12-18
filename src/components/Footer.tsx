import Link from "next/link";
import { personal } from "@/data/personal";
import { socialLinks } from "@/data/social-links";

const footerLinks = [
  { label: "Home", href: "/" },
  { label: "Projects", href: "/projects" },
  { label: "Skills", href: "/skills" },
  { label: "About Me", href: "/about" },
];

/** White footer with oversized light-grey name, like the reference. */
export default function Footer() {
  return (
    <footer className="relative overflow-hidden bg-white text-black">
      <div className="mx-auto grid max-w-[1800px] gap-12 px-[5.7vw] pb-10 pt-24 md:grid-cols-12 md:pt-40">
        <p className="text-[clamp(1.6rem,2.5vw,2.6rem)] font-medium leading-[1.15] tracking-[-0.035em] md:col-span-6">
          {personal.footerLines.map((l) => (
            <span key={l} className="block">
              {l}
            </span>
          ))}
        </p>
        <nav aria-label="Quick links" className="md:col-span-3 md:col-start-8">
          <p className="mb-3 text-[clamp(1rem,1.3vw,1.3rem)] font-medium text-[#f7931e]">Quick Links</p>
          <ul className="space-y-1.5">
            {footerLinks.map((n) => (
              <li key={n.href}>
                <Link href={n.href} className="text-[clamp(1rem,1.25vw,1.2rem)] transition-colors hover:text-orange">
                  {n.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div className="md:col-span-2">
          <p className="mb-3 text-[clamp(1rem,1.3vw,1.3rem)] font-medium text-[#f7931e]">Connect Me On</p>
          <ul className="space-y-1.5">
            {socialLinks.map((s) => (
              <li key={s.id}>
                <a href={s.href} target="_blank" rel="noreferrer" className="text-[clamp(1rem,1.25vw,1.2rem)] transition-colors hover:text-orange">
                  {s.label}
                </a>
              </li>
            ))}
            <li>
              <a href={`mailto:${personal.email}`} className="text-[clamp(1rem,1.25vw,1.2rem)] transition-colors hover:text-orange">
                Email
              </a>
            </li>
          </ul>
        </div>
      </div>

      <p
        aria-hidden
        className="pointer-events-none -mb-[0.2em] select-none whitespace-nowrap text-center font-semibold leading-[0.85] tracking-[-0.05em] text-[#ebe9e6]"
        style={{ fontSize: `min(${Math.min(24, 140 / personal.firstName.length)}vw, 30rem)` }}
      >
        {personal.firstName}
      </p>

      <div className="absolute inset-x-0 bottom-0 flex items-center justify-between px-[2vw] pb-3 text-[clamp(0.75rem,1vw,1rem)] max-sm:static max-sm:flex-col max-sm:gap-1 max-sm:bg-white max-sm:py-4">
        <span>{personal.location}</span>
        <span>
          ©{new Date().getFullYear()} {personal.name}
        </span>
        <span>All Rights Reserved</span>
      </div>
    </footer>
  );
}
