/**
 * SERVICES — the four cards in "What I can help you with?"
 * Each card links to a skill page. `art` picks the shape in the card artwork,
 * `from`/`to` are the two gradient colours of the card.
 */
import type { SkillSlug } from "./skills";

export interface Service {
  title: string;
  href: `/skills/${SkillSlug}`;
  art: "circle" | "square" | "triangle" | "diamond";
  from: string;
  to: string;
  skills: string;
}

export const services: Service[] = [
  { title: "Photography & Videography", href: "/skills/videography", art: "circle", from: "#00c6ff", to: "#0033aa", skills: "Product, lifestyle and brand shoots" },
  { title: "Graphic Design & Branding", href: "/skills/graphic-designing", art: "square", from: "#00b86b", to: "#00b4e0", skills: "Identities, social and campaign design" },
  { title: "Content & AI Creation", href: "/skills/content-creation", art: "triangle", from: "#ff2d95", to: "#ff6a3d", skills: "Content, reels, motion and AI visuals" },
  { title: "E-commerce & Meta Ads", href: "/skills/ecommerce", art: "diamond", from: "#ffe600", to: "#ff6a00", skills: "Shopify stores and paid social" },
];
