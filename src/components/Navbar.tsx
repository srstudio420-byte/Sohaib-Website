"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { navigation, personal } from "@/data/personal";
import { cn } from "@/lib/utils";

/** Centred green pill navigation with the bordo "Let's Connect" button. */
export default function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    let last = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      setHidden(y > 300 && y > last + 2);
      if (y < last - 2) setHidden(false);
      last = y;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => setOpen(false), [pathname]);

  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));

  return (
    <motion.header
      initial={{ y: -90, opacity: 0 }}
      animate={{ y: hidden && !open ? -110 : 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      className="pointer-events-none fixed inset-x-0 top-0 z-50 flex justify-center px-3 pt-[1.9rem] max-sm:pt-4"
    >
      {/* Logo, top left */}
      <Link
        href="/"
        aria-label={`${personal.name}, home`}
        className="pointer-events-auto absolute left-[3vw] top-[1.9rem] grid h-[64px] w-[64px] place-items-center rounded-full bg-black ring-1 ring-white/15 shadow-[0_10px_40px_rgba(0,0,0,0.18)] transition-transform duration-500 ease-expo hover:rotate-[-12deg] hover:scale-105 max-sm:left-3 max-sm:top-4 max-sm:h-[56px] max-sm:w-[56px]"
      >
        <Image src={personal.logo || "/icons/ss-logo-cream.svg"} alt="" width={40} height={40} className="h-[60%] w-[60%] object-contain" priority />
      </Link>

      <nav
        aria-label="Main"
        className="pointer-events-auto relative flex items-center gap-1 rounded-full bg-black p-[0.55rem] ring-1 ring-white/15 shadow-[0_10px_40px_rgba(0,0,0,0.18)] sm:gap-2 sm:pl-6"
      >
        <ul className="hidden items-center sm:flex">
          {navigation.map((item) => {
            const active = isActive(item.href);
            return (
              <li key={item.href}>
                <Link
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  className="group relative block px-4 py-2 text-[19px] text-white lg:px-6"
                >
                  {item.label}
                  <span
                    className={cn(
                      "absolute inset-x-4 -bottom-0.5 h-[2px] origin-left rounded-full bg-accent transition-transform duration-500 ease-expo lg:inset-x-6",
                      active ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100",
                    )}
                  />
                </Link>
              </li>
            );
          })}
        </ul>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-controls="mobile-nav"
          aria-label={open ? "Close menu" : "Open menu"}
          className="grid h-11 w-11 place-items-center rounded-full text-white sm:hidden"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>

        <Link
          href="/contact"
          className="group inline-flex h-[50px] items-center gap-2.5 rounded-full bg-bordo px-6 text-[16px] text-white transition-colors duration-300 hover:bg-white hover:text-black max-sm:h-11 max-sm:px-5 max-sm:text-[15px]"
        >
          Let&apos;s Connect
          <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:rotate-45" />
        </Link>

        <AnimatePresence>
          {open && (
            <motion.ul
              id="mobile-nav"
              initial={{ opacity: 0, y: -10, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -10, scale: 0.96 }}
              transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
              className="absolute left-0 right-0 top-[calc(100%+0.5rem)] origin-top overflow-hidden rounded-3xl bg-black p-2 sm:hidden"
            >
              {navigation.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className={cn(
                      "block rounded-2xl px-5 py-3.5 text-lg",
                      isActive(item.href) ? "bg-white/10 text-white" : "text-white/80",
                    )}
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </motion.ul>
          )}
        </AnimatePresence>
      </nav>
    </motion.header>
  );
}
