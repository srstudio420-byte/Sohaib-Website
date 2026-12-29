"use client";

import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, Check } from "lucide-react";
import { offers } from "@/data/offers";
import { personal } from "@/data/personal";
import { cn } from "@/lib/utils";
import { InstagramIcon, WhatsAppIcon, instagramUrl, whatsappUrl } from "./ui/ConnectButtons";

const options = [...offers.map((o) => o.title), "Free Consultation"];

/** Pick what you need, then open WhatsApp with the message already written, or an Instagram DM. */
export default function ConnectPicker() {
  const [picked, setPicked] = useState<string[]>([]);
  const reduce = useReducedMotion();
  const list = options.filter((o) => picked.includes(o)); // always in the same order
  const text = list.length
    ? `Hi Sohaib, I need help with ${new Intl.ListFormat("en").format(list)}.`
    : personal.contact.whatsappText;
  const toggle = (o: string) => setPicked((p) => (p.includes(o) ? p.filter((x) => x !== o) : [...p, o]));

  const door = "group relative flex min-h-[210px] flex-col justify-between overflow-hidden rounded-[26px] p-6 transition-transform duration-500 ease-expo hover:-translate-y-2 md:min-h-[270px] md:rounded-[34px] md:p-9";
  const big = "pointer-events-none absolute -bottom-[12%] -right-[5%] h-[80%] w-auto opacity-15 transition-transform duration-700 ease-expo group-hover:-rotate-12 group-hover:scale-110";
  const rise = (i: number) => ({
    initial: reduce ? false : ({ opacity: 0, y: 70, rotate: i ? 3 : -3 } as const),
    animate: { opacity: 1, y: 0, rotate: 0 },
    transition: { duration: 1.1, delay: 0.55 + i * 0.12, ease: [0.16, 1, 0.3, 1] as const },
  });

  return (
    <div>
      <fieldset>
        <legend className="text-[17px] text-cream md:text-[20px]">What do you need? Pick one or more.</legend>
        <div className="mt-5 flex flex-wrap gap-2.5">
          {options.map((o) => {
            const on = picked.includes(o);
            return (
              <button
                key={o}
                type="button"
                aria-pressed={on}
                onClick={() => toggle(o)}
                className={cn(
                  "inline-flex items-center gap-2 rounded-full border-[1.5px] px-5 py-2.5 text-[16px] transition-colors duration-300 md:text-[18px]",
                  on ? "border-cream bg-cream text-bordo" : "border-graphite text-cream hover:border-cream",
                )}
              >
                {on && <Check className="h-4 w-4" />}
                {o}
              </button>
            );
          })}
        </div>
      </fieldset>

      <div className="mt-8 grid gap-4 md:mt-9 md:grid-cols-2 md:gap-5">
        <motion.div {...rise(0)}>
          <a href={whatsappUrl(text)} target="_blank" rel="noreferrer" className={cn(door, "h-full bg-cream text-bordo")}>
            <WhatsAppIcon className={big} />
            <span className="flex items-start justify-between gap-4">
              <span className="text-[clamp(2.2rem,4.2vw,4.2rem)] font-semibold leading-none tracking-[-0.05em]">WhatsApp</span>
              <ArrowUpRight className="h-9 w-9 shrink-0 transition-transform duration-500 group-hover:rotate-45 md:h-12 md:w-12" />
            </span>
            <span className="relative block max-w-[26em]">
              <span className="block text-[14px] text-ink">Your message is ready:</span>
              <AnimatePresence mode="wait" initial={false}>
                <motion.span
                  key={text}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.2 }}
                  className="mt-2 inline-block rounded-[18px] rounded-bl-[4px] bg-black px-4 py-3 text-[16px] leading-snug text-cream"
                >
                  {text}
                </motion.span>
              </AnimatePresence>
            </span>
          </a>
        </motion.div>
        <motion.div {...rise(1)}>
          <a href={instagramUrl} target="_blank" rel="noreferrer" className={cn(door, "h-full bg-bordo text-cream")}>
            <InstagramIcon className={big} />
            <span className="flex items-start justify-between gap-4">
              <span className="text-[clamp(2.2rem,4.2vw,4.2rem)] font-semibold leading-none tracking-[-0.05em]">Instagram</span>
              <ArrowUpRight className="h-9 w-9 shrink-0 transition-transform duration-500 group-hover:rotate-45 md:h-12 md:w-12" />
            </span>
            <span className="relative block">
              <span className="block text-[14px] text-cream/80">Opens a direct message to</span>
              <span className="mt-1 block text-[clamp(1.2rem,1.8vw,1.7rem)] font-medium">@{personal.instagram}</span>
            </span>
          </a>
        </motion.div>
      </div>
    </div>
  );
}
