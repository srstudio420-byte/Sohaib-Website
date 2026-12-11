import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";

interface ButtonLinkProps {
  href: string;
  children: React.ReactNode;
  variant?: "solid" | "ghost" | "text";
  className?: string;
  icon?: boolean;
  external?: boolean;
}

const base =
  "group/btn relative inline-flex whitespace-nowrap items-center justify-center gap-3 overflow-hidden rounded-full font-sans text-[12px] font-medium uppercase tracking-[0.18em] transition-colors duration-500 ease-expo";

const variants = {
  solid: "h-12 bg-white px-7 text-black hover:bg-mist",
  ghost: "h-12 border border-graphite px-7 text-white hover:border-white",
  text: "h-auto px-0 text-white",
};

export default function ButtonLink({
  href,
  children,
  variant = "solid",
  className,
  icon = true,
  external,
}: ButtonLinkProps) {
  const content = (
    <>
      <span className="relative">
        {children}
        {variant === "text" && (
          <span className="absolute -bottom-1 left-0 h-px w-full origin-left scale-x-100 bg-white transition-transform duration-500 ease-expo group-hover/btn:scale-x-0" />
        )}
      </span>
      {icon && (
        <span className="relative h-4 w-4 overflow-hidden" aria-hidden>
          <ArrowUpRight className="absolute inset-0 h-4 w-4 transition-transform duration-500 ease-expo group-hover/btn:-translate-y-4 group-hover/btn:translate-x-4" />
          <ArrowUpRight className="absolute inset-0 h-4 w-4 -translate-x-4 translate-y-4 transition-transform duration-500 ease-expo group-hover/btn:translate-x-0 group-hover/btn:translate-y-0" />
        </span>
      )}
    </>
  );

  const cls = cn(base, variants[variant], className);
  if (external || href.startsWith("http") || href.startsWith("mailto:")) {
    return (
      <a href={href} className={cls} target={href.startsWith("http") ? "_blank" : undefined} rel="noreferrer">
        {content}
      </a>
    );
  }
  return (
    <Link href={href} className={cls}>
      {content}
    </Link>
  );
}
