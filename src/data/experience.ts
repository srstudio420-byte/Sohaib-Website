/**
 * PROFESSIONAL EXPERIENCE
 * ----------------------------------------------------------------------------
 * Shown on the homepage timeline and the About page. Ordered most recent first.
 * Add, remove or reorder entries freely.
 */

export interface Experience {
  company: string;
  descriptor: string;
  role: string;
  period: string;
  points: string[];
}

export const experience: Experience[] = [
  {
    company: "NEXQUICK",
    descriptor: "Digital Agency",
    role: "Creative Director",
    period: "Aug 2026 — Present",
    points: [
      "Manage creative production.",
      "Lead shoots and creative direction.",
      "Manage video editing and graphic design.",
      "Oversee end-to-end content delivery.",
      "Coordinate teams and maintain quality.",
    ],
  },
  {
    company: "Wearunaish",
    descriptor: "Clothing Brand · formerly Streetfunkers",
    role: "Founder & Creative Head",
    period: "2022 — Present",
    points: [
      "Built brand identity and product direction.",
      "Managed Shopify store operations.",
      "Planned social media content and campaigns.",
      "Created promotional visuals.",
      "Worked on brand growth and online sales.",
    ],
  },
  {
    company: "Freelance / International Agencies",
    descriptor: "Design",
    role: "Graphic Designer",
    period: "2020 — Present",
    points: [
      "Created brand identities.",
      "Designed social media creatives.",
      "Produced campaign visuals.",
      "Developed digital and print assets.",
    ],
  },
  {
    company: "Freelance",
    descriptor: "Production",
    role: "Photographer, Videographer & Content Creator",
    period: "2019 — Present",
    points: [
      "Product and lifestyle photography.",
      "Brand videography.",
      "Content production.",
      "Social media campaign editing.",
    ],
  },
  {
    company: "Jild Craft",
    descriptor: "Leather Brand",
    role: "Team Lead & Marketing Manager",
    period: "2018 — 2024",
    points: [
      "Led brand marketing and creative campaigns.",
      "Managed production and creative teams.",
      "Directed product photography and videography.",
      "Oversaw leather product development.",
      "Contributed to business strategy and customer relationships.",
    ],
  },
];
