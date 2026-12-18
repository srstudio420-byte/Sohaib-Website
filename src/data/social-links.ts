/**
 * SOCIAL LINKS
 * ----------------------------------------------------------------------------
 * Replace each `href` with your own profile URL and `handle` with your username.
 * The placeholders below point to each platform's homepage so no link is broken.
 * Remove an entry to hide it everywhere, or add a new one with the same shape.
 */

export interface SocialLink {
  id: string;
  label: string;
  handle: string;
  href: string;
}

export const socialLinks: SocialLink[] = [
  { id: "instagram", label: "Instagram · WearNumaish", handle: "@wearnumaish", href: "https://www.instagram.com/wearnumaish" },
  { id: "instagram-culture", label: "Instagram · Numaish Culture", handle: "@numaishculture", href: "https://www.instagram.com/numaishculture" },
  { id: "behance", label: "Behance", handle: "behance.net/sohaibsohail2", href: "https://www.behance.net/sohaibsohail2" },
];
