import Image from "next/image";
import Link from "next/link";
import { personal } from "@/data/personal";

/**
 * LOGO — set `personal.logo` in src/data/personal.ts to your file
 * (e.g. "/images/logo.svg"). Until then a monogram placeholder is shown.
 */
export default function Logo({ onClick }: { onClick?: () => void }) {
  return (
    <Link href="/" onClick={onClick} className="flex items-center gap-3" aria-label={`${personal.name} — home`}>
      {personal.logo ? (
        <Image src={personal.logo} alt={`${personal.name} logo`} width={120} height={40} className="h-8 w-auto" priority />
      ) : (
        <>
          <span className="grid h-9 w-9 place-items-center rounded-full border border-graphite font-display text-[12px] font-semibold tracking-tight">
            {personal.monogram}
          </span>
          <span className="hidden font-display text-[11px] uppercase leading-tight tracking-[0.22em] text-mist sm:block">
            Logo
            <br />
            <span className="text-ash">Placeholder</span>
          </span>
        </>
      )}
    </Link>
  );
}
