import { personal } from "@/data/personal";
import { cn } from "@/lib/utils";

export const whatsappUrl = (text: string = personal.contact.whatsappText) =>
  `https://wa.me/${personal.whatsapp}?text=${encodeURIComponent(text)}`;
/** Opens a new message to this account in the Instagram app or website. */
export const instagramUrl = `https://ig.me/m/${personal.instagram}`;

export function WhatsAppIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden>
      <path d="M12 3a9 9 0 0 0-7.8 13.5L3 21l4.6-1.2A9 9 0 1 0 12 3Z" />
      <path
        d="M9.3 7.9c-.2-.4-.4-.4-.7-.4-.8 0-1.5.8-1.5 1.9 0 1 .7 2.2 1.9 3.5 1.5 1.6 3 2.5 4.5 2.5 1.2 0 2.1-.7 2.2-1.6 0-.3-.1-.4-.4-.5l-1.5-.7c-.3-.1-.5-.1-.7.2l-.5.6c-.2.2-.4.2-.6.1-1-.4-1.9-1.2-2.5-2.2-.1-.2-.1-.4.1-.6l.4-.5c.1-.2.2-.4.1-.6Z"
        fill="currentColor"
        stroke="none"
      />
    </svg>
  );
}

export function InstagramIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className={className} aria-hidden>
      <rect x="3" y="3" width="18" height="18" rx="5.2" />
      <circle cx="12" cy="12" r="4.1" />
      <circle cx="17.2" cy="6.8" r="1.2" fill="currentColor" stroke="none" />
    </svg>
  );
}

/** The two ways to reach me: WhatsApp (message already written) and an Instagram DM. */
export default function ConnectButtons({ className, message }: { className?: string; message?: string }) {
  const base =
    "group inline-flex h-14 items-center justify-center gap-3 rounded-full px-7 text-[17px] font-medium transition-colors duration-300 max-sm:w-full";
  const icon = "h-6 w-6 shrink-0 transition-transform duration-500 ease-expo group-hover:-rotate-12 group-hover:scale-110";
  return (
    <div className={cn("flex w-full flex-wrap justify-center gap-3 max-sm:mx-auto max-sm:max-w-[330px]", className)}>
      <a href={whatsappUrl(message)} target="_blank" rel="noreferrer" className={cn(base, "bg-cream text-bordo hover:bg-white")}>
        <WhatsAppIcon className={icon} />
        WhatsApp me
      </a>
      <a href={instagramUrl} target="_blank" rel="noreferrer" className={cn(base, "border-[1.5px] border-cream/70 text-cream hover:bg-cream hover:text-bordo")}>
        <InstagramIcon className={icon} />
        DM on Instagram
      </a>
    </div>
  );
}
