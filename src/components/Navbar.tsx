"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { navigation, personal } from "@/data/personal";
import { socialLinks } from "@/data/social-links";
import Logo from "./ui/Logo";
import { cn } from "@/lib/utils";

const HOME_SECTIONS = ["skills", "experience"];

export default function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [section, setSection] = useState<string | null>(null);

  // Hide on scroll down, reveal on scroll up.
  useEffect(() => {
    let last = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 24);
      setHidden(y > 240 && y > last);
      last = y;
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Track which homepage section is in view for the active indicator.
  useEffect(() => {
    if (pathname !== "/") {
      setSection(null);
      return;
    }
    const els = HOME_SECTIONS.map((id) => document.getElementById(id)).filter(Boolean) as HTMLElement[];
    const visible = new Map<string, boolean>();
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => visible.set(e.target.id, e.isIntersecting));
        setSection(HOME_SECTIONS.find((id) => visible.get(id)) ?? null);
      },
      { rootMargin: "-45% 0px -45% 0px" },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [pathname]);

  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    document.documentElement.style.overflow = open ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const isActive = (href: string) => {
    if (href.startsWith("/#")) return pathname === "/" && section === href.slice(2);
    if (href === "/") return pathname === "/" && !section;
    return pathname === href || pathname.startsWith(href + "/") ||
      (href === "/#skills" && pathname.startsWith("/skills"));
  };
  const activeHref =
    navigation.find((n) => isActive(n.href))?.href ??
    (pathname.startsWith("/skills") ? "/#skills" : undefined);

  return (
    <>
      <motion.header
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: hidden && !open ? -100 : 0, opacity: 1 }}
        transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        className="fixed inset-x-0 top-0 z-50 pt-4"
      >
        <nav
          aria-label="Main"
          className={cn(
            "container-x flex items-center justify-between gap-4",
          )}
        >
          <div className={cn("rounded-full transition-colors duration-500", scrolled && "bg-black/50 backdrop-blur-md")}>
            <Logo />
          </div>

          <ul
            className={cn(
              "hidden items-center gap-1 rounded-full border border-graphite/80 p-1.5 transition-colors duration-500 lg:flex",
              scrolled ? "bg-black/70 backdrop-blur-md" : "bg-black/30 backdrop-blur-sm",
            )}
          >
            {navigation.map((item) => {
              const active = activeHref === item.href;
              return (
                <li key={item.href} className="relative">
                  {active && (
                    <motion.span
                      layoutId="nav-pill"
                      className="absolute inset-0 rounded-full bg-white"
                      transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    />
                  )}
                  <Link
                    href={item.href}
                    aria-current={active ? "page" : undefined}
                    className={cn(
                      "relative z-10 block rounded-full px-4 py-2 text-[13px] transition-colors duration-300",
                      active ? "text-black" : "text-mist hover:text-white",
                    )}
                  >
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>

          <div className="flex items-center gap-3">
            <Link
              href="/contact"
              className="hidden h-11 items-center rounded-full border border-graphite bg-black/40 px-5 text-[12px] font-medium uppercase tracking-[0.18em] backdrop-blur-sm transition-colors duration-500 hover:border-white hover:bg-white hover:text-black sm:inline-flex"
            >
              Let&apos;s Talk
            </Link>
            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? "Close menu" : "Open menu"}
              className="relative grid h-11 w-11 place-items-center rounded-full border border-graphite bg-black/40 backdrop-blur-sm lg:hidden"
            >
              <span className="relative block h-3 w-5">
                <span
                  className={cn(
                    "absolute left-0 top-0 h-px w-5 bg-white transition-transform duration-500 ease-expo",
                    open && "translate-y-1.5 rotate-45",
                  )}
                />
                <span
                  className={cn(
                    "absolute bottom-0 left-0 h-px w-5 bg-white transition-transform duration-500 ease-expo",
                    open && "-translate-y-1.5 -rotate-45",
                  )}
                />
              </span>
            </button>
          </div>
        </nav>
      </motion.header>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            role="dialog"
            aria-modal="true"
            aria-label="Menu"
            initial={{ clipPath: "circle(0% at calc(100% - 2.75rem) 2.4rem)" }}
            animate={{ clipPath: "circle(150% at calc(100% - 2.75rem) 2.4rem)" }}
            exit={{ clipPath: "circle(0% at calc(100% - 2.75rem) 2.4rem)" }}
            transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
            className="fixed inset-0 z-40 flex flex-col bg-black lg:hidden"
          >
            <div className="container-x flex flex-1 flex-col justify-between pb-10 pt-28">
              <ul className="space-y-1">
                {navigation.map((item, i) => (
                  <li key={item.href} className="overflow-hidden border-b border-graphite/60">
                    <motion.div
                      initial={{ y: "100%" }}
                      animate={{ y: 0 }}
                      exit={{ y: "100%" }}
                      transition={{ duration: 0.7, delay: 0.15 + i * 0.05, ease: [0.16, 1, 0.3, 1] }}
                    >
                      <Link
                        href={item.href}
                        onClick={() => setOpen(false)}
                        className="flex items-baseline justify-between py-4"
                      >
                        <span className="display text-[clamp(2.4rem,11vw,4rem)]">{item.label}</span>
                        <span className="font-display text-xs text-ash">0{i + 1}</span>
                      </Link>
                    </motion.div>
                  </li>
                ))}
              </ul>
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1, transition: { delay: 0.5 } }}
                exit={{ opacity: 0 }}
                className="mt-10 flex flex-wrap items-end justify-between gap-6 text-sm text-mist"
              >
                <a href={`mailto:${personal.email}`} className="text-white">
                  {personal.email}
                </a>
                <div className="flex gap-5">
                  {socialLinks.map((s) => (
                    <a key={s.id} href={s.href} target="_blank" rel="noreferrer" className="hover:text-white">
                      {s.label}
                    </a>
                  ))}
                </div>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
