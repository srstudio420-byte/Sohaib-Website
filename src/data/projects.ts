/**
 * PROJECTS
 * ----------------------------------------------------------------------------
 * Every project card, the /projects gallery, the homepage "Selected Works" and
 * each /projects/[slug] detail page are generated from this one list.
 *
 * The entries below are EMPTY SLOTS, not real work. Replace each one with a
 * real project (or delete it). To add a project, copy an entry and change:
 *   - slug:        URL of the detail page (/projects/your-slug), lowercase-with-dashes
 *   - title, year, client, role, description
 *   - categories:  one or more ids from `projectCategories` (first one is the main label)
 *   - skills:      skill page slugs where this project should also appear
 *   - cover:       "/images/projects/your-slug/cover.jpg"
 *   - gallery:     ["/images/projects/your-slug/01.jpg", ...]
 *   - video:       "/videos/projects/your-slug.mp4" (optional)
 *   - featured:    true to show it in homepage "Selected Works"
 *   - placeholder: set to false once it holds real content (removes the "slot" label)
 */

import type { SkillSlug } from "./skills";

export const projectCategories = {
  photography: "Photography",
  videography: "Videography",
  "graphic-design": "Graphic Design",
  "brand-identity": "Brand Identity",
  "content-creation": "Content Creation",
  "motion-graphics": "Motion Graphics",
  "ai-content": "AI Visual Content",
  ecommerce: "E-commerce",
} as const;

export type ProjectCategory = keyof typeof projectCategories;

/** Filter tabs on the /projects page (in order). */
export const projectFilters: { id: ProjectCategory | "all"; label: string }[] = [
  { id: "all", label: "All" },
  { id: "photography", label: "Photography" },
  { id: "videography", label: "Videography" },
  { id: "graphic-design", label: "Graphic Design" },
  { id: "content-creation", label: "Content Creation" },
  { id: "motion-graphics", label: "Motion Graphics" },
  { id: "ai-content", label: "AI Content" },
  { id: "ecommerce", label: "E-commerce" },
];

export interface Project {
  slug: string;
  title: string;
  year: string;
  client: string;
  role: string;
  description: string;
  categories: ProjectCategory[];
  skills: SkillSlug[];
  cover: string;
  gallery: string[];
  video: string;
  featured: boolean;
  placeholder: boolean;
}

const slotText =
  "This is an empty project slot. Add the brief, your role, the creative approach and the outcome in src/data/projects.ts.";

export const projects: Project[] = [
  {
    slug: "photography-project",
    title: "Photography Project",
    year: "",
    client: "",
    role: "",
    description: slotText,
    categories: ["photography"],
    skills: ["photography", "photo-editing"],
    cover: "",
    gallery: [],
    video: "",
    featured: true,
    placeholder: true,
  },
  {
    slug: "videography-project",
    title: "Videography Project",
    year: "",
    client: "",
    role: "",
    description: slotText,
    categories: ["videography"],
    skills: ["videography", "video-editing"],
    cover: "",
    gallery: [],
    video: "",
    featured: true,
    placeholder: true,
  },
  {
    slug: "graphic-design-project",
    title: "Graphic Design Project",
    year: "",
    client: "",
    role: "",
    description: slotText,
    categories: ["graphic-design"],
    skills: ["graphic-designing"],
    cover: "",
    gallery: [],
    video: "",
    featured: true,
    placeholder: true,
  },
  {
    slug: "brand-identity-project",
    title: "Brand Identity Project",
    year: "",
    client: "",
    role: "",
    description: slotText,
    categories: ["brand-identity", "graphic-design"],
    skills: ["graphic-designing", "content-creation"],
    cover: "",
    gallery: [],
    video: "",
    featured: true,
    placeholder: true,
  },
  {
    slug: "content-creation-project",
    title: "Content Creation Project",
    year: "",
    client: "",
    role: "",
    description: slotText,
    categories: ["content-creation"],
    skills: ["content-creation", "meta-ads"],
    cover: "",
    gallery: [],
    video: "",
    featured: true,
    placeholder: true,
  },
  {
    slug: "motion-graphics-project",
    title: "Motion Graphics Project",
    year: "",
    client: "",
    role: "",
    description: slotText,
    categories: ["motion-graphics"],
    skills: ["motion-graphics", "video-editing"],
    cover: "",
    gallery: [],
    video: "",
    featured: true,
    placeholder: true,
  },
  {
    slug: "ai-visual-project",
    title: "AI Visual Project",
    year: "",
    client: "",
    role: "",
    description: slotText,
    categories: ["ai-content"],
    skills: ["ai-content-creation"],
    cover: "",
    gallery: [],
    video: "",
    featured: true,
    placeholder: true,
  },
  {
    slug: "ecommerce-project",
    title: "E-commerce Project",
    year: "",
    client: "",
    role: "",
    description: slotText,
    categories: ["ecommerce"],
    skills: ["ecommerce", "meta-ads"],
    cover: "",
    gallery: [],
    video: "",
    featured: true,
    placeholder: true,
  },
];

export const getProject = (slug: string) => projects.find((p) => p.slug === slug);

export const getProjectsForSkill = (skill: SkillSlug) =>
  projects.filter((p) => p.skills.includes(skill));

export const featuredProjects = () => projects.filter((p) => p.featured);

export const categoryLabel = (id: ProjectCategory) => projectCategories[id];

/**
 * HOMEPAGE "Beyond the Visuals" tabs.
 * layout: "grid" (2×2 cards), "pair" (2 cards), "row" (4 small cards),
 *         "glow" (cut-out product images with a coloured glow behind them).
 * Card layouts show projects from `categories`; "glow" shows `images`.
 */
export const homeProjectTabs: {
  label: string;
  layout: "grid" | "pair" | "row" | "glow";
  categories?: ProjectCategory[];
  images?: { src: string; glow: string; alt: string }[];
  button?: { label: string; href: string };
}[] = [
  { label: "Photography & Videography", layout: "grid", categories: ["photography", "videography", "motion-graphics"] },
  { label: "Design & Branding", layout: "pair", categories: ["graphic-design", "brand-identity"] },
  { label: "Content, AI & E-commerce", layout: "row", categories: ["content-creation", "ai-content", "ecommerce"] },
  {
    label: "Product Photography",
    layout: "glow",
    // Transparent PNGs of products you shot, e.g. "/images/photography/product-1.png"
    images: [
      { src: "", glow: "#2fd5ff", alt: "Product shot 1" },
      { src: "", glow: "#3cff4a", alt: "Product shot 2" },
    ],
    button: { label: "View Product Work", href: "/skills/photography" },
  },
];
