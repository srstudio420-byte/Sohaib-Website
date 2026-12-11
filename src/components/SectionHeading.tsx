import Reveal from "./ui/Reveal";
import { cn } from "@/lib/utils";

interface SectionHeadingProps {
  index?: string;
  eyebrow: string;
  title: React.ReactNode;
  intro?: string;
  align?: "left" | "split";
  className?: string;
  as?: "h1" | "h2";
}

/** Editorial section heading: index + eyebrow label, oversized title, optional intro. */
export default function SectionHeading({
  index,
  eyebrow,
  title,
  intro,
  align = "left",
  className,
  as: Tag = "h2",
}: SectionHeadingProps) {
  return (
    <div
      className={cn(
        "mb-12 md:mb-20",
        align === "split" && "grid gap-8 md:grid-cols-12 md:items-end",
        className,
      )}
    >
      <div className={cn(align === "split" && "md:col-span-8")}>
        <Reveal>
          <p className="eyebrow mb-6 flex items-center gap-4">
            {index && <span className="text-white">{index}</span>}
            <span className="h-px w-10 bg-graphite" aria-hidden />
            {eyebrow}
          </p>
        </Reveal>
        <Reveal delay={0.05}>
          <Tag className="display text-[clamp(2.6rem,7vw,6.5rem)]">{title}</Tag>
        </Reveal>
      </div>
      {intro && (
        <Reveal
          delay={0.12}
          className={cn(align === "split" ? "md:col-span-4 md:pb-3" : "mt-8 max-w-xl")}
        >
          <p className="text-[15px] leading-relaxed text-mist">{intro}</p>
        </Reveal>
      )}
    </div>
  );
}
