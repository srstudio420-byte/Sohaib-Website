import { clients } from "@/data/clients";
import { cn } from "@/lib/utils";

const ROWS = 4;
const per = Math.ceil(clients.length / ROWS);
const rows = Array.from({ length: ROWS }, (_, i) => clients.slice(i * per, (i + 1) * per));

/** Client names running past in big type, each row the other way. Hover to pause. */
export default function ClientReel() {
  return (
    <div className="group/reel">
      <ul className="sr-only">
        {clients.map((c) => (
          <li key={c}>{c}</li>
        ))}
      </ul>
      <div aria-hidden className="space-y-1.5 overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_9%,#000_91%,transparent)] motion-reduce:[mask-image:none]">
        {rows.map((row, r) => (
          <div
            key={r}
            className="flex w-max animate-marquee whitespace-nowrap group-hover/reel:[animation-play-state:paused] motion-reduce:w-auto motion-reduce:animate-none"
            style={{ animationDuration: `${24 + r * 3}s`, animationDirection: r % 2 ? "reverse" : undefined }}
          >
            {[0, 1].map((copy) => (
              <div key={copy} className={cn("flex shrink-0 motion-reduce:shrink motion-reduce:flex-wrap", copy === 1 && "motion-reduce:hidden")}>
                {row.map((c, i) => (
                  <span
                    key={c}
                    className={cn(
                      "flex items-center text-[clamp(1.7rem,2.5vw,2.6rem)] font-semibold leading-[1.25] tracking-[-0.04em]",
                      (i + r) % 2 ? "text-cream/50" : "text-cream",
                    )}
                  >
                    {c}
                    <span className="mx-[0.45em] h-[0.2em] w-[0.2em] rounded-full bg-accent" />
                  </span>
                ))}
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
