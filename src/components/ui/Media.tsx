import Image from "next/image";
import { cn } from "@/lib/utils";

interface MediaProps {
  /** Image path in /public. Empty = placeholder. */
  src?: string;
  /** Optional video path in /public. Takes priority over `src` (used as poster). */
  video?: string;
  alt: string;
  /** Placeholder label, e.g. "Hero portrait". */
  label?: string;
  /** Hint shown on placeholders: where to put the file. */
  hint?: string;
  /** CSS aspect ratio, e.g. "4/5". Omit when the parent controls the size. */
  ratio?: string;
  className?: string;
  sizes?: string;
  priority?: boolean;
  /** Show the label/hint text on the placeholder (turn off for tiny tiles). */
  showText?: boolean;
  kind?: "image" | "video";
}

/**
 * Renders a real image/video when a path is provided, otherwise an elegant
 * labelled placeholder that tells you exactly which file to add.
 */
export default function Media({
  src,
  video,
  alt,
  label,
  hint,
  ratio,
  className,
  sizes = "(max-width: 768px) 100vw, 50vw",
  priority,
  showText = true,
  kind = "image",
}: MediaProps) {
  const style = ratio ? { aspectRatio: ratio } : undefined;

  if (video) {
    return (
      <div className={cn("relative overflow-hidden bg-coal", className)} style={style}>
        <video
          className="absolute inset-0 h-full w-full object-cover"
          src={video}
          poster={src || undefined}
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          aria-label={alt}
        />
      </div>
    );
  }

  if (src) {
    return (
      <div className={cn("relative overflow-hidden bg-coal", className)} style={style}>
        <Image
          src={src}
          alt={alt}
          fill
          sizes={sizes}
          priority={priority}
          className="object-cover"
        />
      </div>
    );
  }

  return (
    <div
      role="img"
      aria-label={`Placeholder: ${alt}`}
      className={cn("group/ph relative isolate overflow-hidden bg-coal", className)}
      style={style}
    >
      <div className="grain pointer-events-none absolute inset-0 opacity-[0.08]" />
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(120%_80%_at_20%_0%,#1d5752_0%,transparent_55%)] opacity-70" />
      <div className="pointer-events-none absolute inset-0 translate-x-[-120%] bg-[linear-gradient(100deg,transparent_30%,rgba(255,255,255,0.05)_50%,transparent_70%)] transition-transform duration-[1400ms] ease-expo group-hover/ph:translate-x-[120%]" />
      {/* corner ticks */}
      {["left-3 top-3 border-l border-t", "right-3 top-3 border-r border-t", "left-3 bottom-3 border-l border-b", "right-3 bottom-3 border-r border-b"].map((c) => (
        <span key={c} className={cn("pointer-events-none absolute h-3 w-3 border-ash/70", c)} />
      ))}
      {showText && (
        <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 p-6 text-center">
          <span className="font-display text-[10px] uppercase tracking-[0.3em] text-mist">
            {kind === "video" ? "▶ Video" : "Image"}
            {ratio ? ` · ${ratio.replace("/", ":")}` : ""}
          </span>
          {label && <span className="font-display text-sm text-white/80 sm:text-base">{label}</span>}
          {hint && <span className="max-w-[90%] break-all font-display text-[10px] text-ash">{hint}</span>}
        </div>
      )}
    </div>
  );
}
