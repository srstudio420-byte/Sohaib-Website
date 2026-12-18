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
  { title: "Photography & Videography", href: "/skills/videography", art: "circle", from: "#a52a37", to: "#6c151e", skills: "Product, lifestyle and brand shoots" },
  { title: "Graphic Design & Branding", href: "/skills/graphic-designing", art: "square", from: "#2f7a72", to: "#0f3d3a", skills: "Identities, social and campaign design" },
  { title: "Content & AI Creation", href: "/skills/content-creation", art: "triangle", from: "#6c151e", to: "#0f3d3a", skills: "Content, reels, motion and AI visuals" },
  { title: "E-commerce & Meta Ads", href: "/skills/ecommerce", art: "diamond", from: "#e0b48c", to: "#6c151e", skills: "Shopify stores and paid social" },
];
