/**
 * PROFESSIONAL EXPERIENCE
 * ----------------------------------------------------------------------------
 * Shown on the About page. Ordered most recent first. Taken from the CV.
 * Add, remove or reorder entries freely.
 *   duration: optional short length, e.g. "6 months"
 *   clients:  optional list of brands, shown as chips
 */

export interface Experience {
  company: string;
  descriptor: string;
  role: string;
  period: string;
  duration?: string;
  clients?: string[];
  points: string[];
}

export const experience: Experience[] = [
  {
    company: "Nexquick",
    descriptor: "Digital Agency",
    role: "Creative Director",
    period: "2026 — Present",
    duration: "6 months",
    clients: ["ZainJee Fabrics", "Draffan Qaiser", "Nourish by Dr Affan", "Bilal Marth", "Mléko", "+ 4–5 more brands"],
    points: [
      "Manage creative production for a roster of fashion, food and lifestyle brands.",
      "Lead shoots, scripting, creative direction, video editing, graphic design, AI video and motion graphics.",
      "Own end-to-end delivery, from pre-production to post-production.",
      "Handle client communication, creative planning and team coordination.",
    ],
  },
  {
    company: "World Cricket Festival",
    descriptor: "International agency · Dubai",
    role: "Creative Director (Freelance)",
    period: "Freelance",
    duration: "3 months",
    points: [
      "Worked on creative direction, branding concepts and content ideas.",
      "Developed creative assets for event promotion and digital platforms.",
    ],
  },
  {
    company: "WearNumaish",
    descriptor: "Clothing brand · formerly Streetfunkers",
    role: "Founder & Creative Head",
    period: "2022 — Present",
    points: [
      "Built the brand's identity and product direction from the ground up, including a full rebrand.",
      "Set up and run end-to-end Shopify store operations and online sales.",
      "Plan and produce social content, campaigns and promotional visuals that grew organic engagement.",
      "Kept the brand growing through partnership challenges and a changing market.",
    ],
  },
  {
    company: "Freelance · Multiple clients",
    descriptor: "Local & international agencies and brands",
    role: "Graphic Designer",
    period: "2020 — Present",
    points: [
      "Brand identities, social media creatives, campaign visuals and print/digital assets.",
      "Concept-driven visual systems, from brief to final execution, consistent across platforms.",
    ],
  },
  {
    company: "Freelance · Multiple clients",
    descriptor: "Brands and independent clients",
    role: "Photographer, Videographer & Content Creator",
    period: "2019 — Present",
    points: [
      "Product, lifestyle and campaign photography and videography.",
      "Edited on-brand visual content for social media and digital campaigns.",
    ],
  },
  {
    company: "Jild Craft",
    descriptor: "Leather brand",
    role: "Team Lead & Marketing Manager",
    period: "2018 — 2024",
    points: [
      "Led brand marketing, creative campaigns and customer engagement that grew the brand.",
      "Managed the production and creative team: product photography, videography and social campaigns.",
      "Oversaw leather product development, wallets and handmade accessories, from concept to production.",
      "Shaped business strategy and strengthened customer relationships.",
    ],
  },
];
