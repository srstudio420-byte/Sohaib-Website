export function cn(...classes: (string | false | null | undefined)[]) {
  return classes.filter(Boolean).join(" ");
}

export const pad = (n: number) => String(n).padStart(2, "0");
