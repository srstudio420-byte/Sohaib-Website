/**
 * SERVICES — the four cards in "What I can help you with?"
 * Each card links to the contact page.
 *   image:    the 3D object on the card (transparent WebP/PNG in /public/images/services)
 *   from/to:  the two gradient colours of the card label (`from` also tints the glow)
 */

export interface Service {
  title: string;
  href: "/contact";
  image: string;
  from: string;
  to: string;
  skills: string;
}

export const services: Service[] = [
  { title: "Photography & Videography", href: "/contact", image: "/images/services/photo-video.webp", from: "#a52a37", to: "#6c151e", skills: "Product, lifestyle and brand shoots" },
  { title: "Graphic Design & Branding", href: "/contact", image: "/images/services/design.webp", from: "#2f7a72", to: "#0f3d3a", skills: "Identities, social and campaign design" },
  { title: "Content & AI Creation", href: "/contact", image: "/images/services/content-ai.webp", from: "#6c151e", to: "#0f3d3a", skills: "Content, reels, motion and AI visuals" },
  { title: "E-commerce & Meta Ads", href: "/contact", image: "/images/services/ecommerce.webp", from: "#e0b48c", to: "#6c151e", skills: "Shopify stores and paid social" },
];
