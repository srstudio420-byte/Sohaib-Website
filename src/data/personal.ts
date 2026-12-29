import type { DesignImage } from "./designs";
import { clip } from "./videos";
/**
 * PERSONAL DETAILS
 * ----------------------------------------------------------------------------
 * Everything about you lives here. Change a value and it updates across the
 * whole site. Image paths are relative to /public (e.g. "/images/profile/me.jpg").
 * Leave an image path empty ("") to show the styled placeholder instead.
 */

export const personal = {
  /** Your name, shown in the footer, page titles and SEO. */
  name: "Sohaib Sohail",
  /** Short role line used in the navbar logo fallback and metadata. */
  role: "Creative Director & Content Creator",
  /** Monogram shown when no logo image is set (2–3 characters work best). */
  monogram: "SS",
  /** Logo shown top left. Empty = the SS butterfly logo in cream (/icons/ss-logo-cream.svg). */
  logo: "",
  /** Main hero / about photograph, e.g. "/images/profile/portrait.jpg" (4:5 works best). */
  portrait: "",
  /** Second photograph used on the About page (optional). */
  aboutPortrait: "/images/profile/cutout.webp",
  /** WhatsApp number in international form, digits only (0310-1498014 in Pakistan = 923101498014). */
  whatsapp: "923101498014",
  /** Instagram username that the "DM on Instagram" buttons open. */
  instagram: "numaishculture",
  location: "Lahore, Pakistan · Available worldwide",
  /** Public URL of the site. Can also be set with NEXT_PUBLIC_SITE_URL. */
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL || "https://sohaibworks.vercel.app",

  /** Short name shown huge behind your photo on the homepage. */
  firstName: "Sohaib",
  /**
   * Homepage cut-out photo: a PNG with a transparent background works best,
   * e.g. "/images/profile/cutout.png". Empty = placeholder silhouette.
   */
  cutout: "/images/profile/cutout-paper.webp",
  /** Optional decorative images floating around the cut-out (transparent PNGs). Empty = the camera lens (/images/profile/lens.webp). Slot 1 (biggest) sits in front of the photo, slots 2–3 (smaller) behind it. */
  heroDecor: ["", "", ""],
  hero: {
    greeting: "Hello I'm",
    tagline: ["Turning Ideas Into", "Visual Experiences."],
    label: "Creative Director / Content Creator",
    headline: ["Turning Ideas", "Into Visual", "Experiences."],
    statement: ["Creativity.", "Storytelling.", "Visual Impact."],
    description:
      "Freelance creative director in Lahore. I take brands from the first idea to the final frame: shoots, scripts, edits, design, AI video and e-commerce.",
    primaryCta: { label: "More About Me", href: "/about" },
    secondaryCta: { label: "Let's Connect", href: "/contact" },
  },

  /** Centred statement under the hero (words light up as you scroll). */
  statement:
    "I combine creative direction with hands-on production to deliver visual work that is clear, consistent and made to perform. From the first idea to the final frame, every piece is planned, shot, designed and edited with intent.",
  /** Three short lines in the footer. */
  footerLines: ["Creative Direction.", "Visual Storytelling.", "Digital Growth."],
  intro: {
    heading: "More Than Just Creativity.",
    lead: "Creative Director and content creator from Lahore, with 4+ years across filmmaking, photography, videography and post-production, and 6+ years in design.",
    paragraphs: [
      "I take projects from pre-production to final delivery: scripting, shoot planning, directing, editing, design, client communication and team management.",
      "Today I lead creative production at Nexquick, a digital agency, for brands like ZainJee, Dr Affan Qaiser, Nourish by Dr Nazish, Bilal Marth and Mléko.",
      "Before that I built and scaled two brands end to end, Jild Craft and WearNumaish, and I bring that hands-on e-commerce, brand building and digital marketing experience to every project.",
    ],
  },

  /** About page copy. Edit freely. */
  about: {
    heading: "A Creative Practice Built on Craft and Clarity.",
    philosophyHeading: "Creative Philosophy",
    philosophy: [
      {
        title: "Idea first",
        text: "Every visual starts with a clear idea: who it is for, what it should make them feel, and what it needs to achieve.",
      },
      {
        title: "Craft in every frame",
        text: "Lighting, composition, pacing and type are considered together, so the final piece feels intentional from start to finish.",
      },
      {
        title: "Built to perform",
        text: "Creative work lives in stores, feeds and campaigns. It should look beautiful and do its job for the brand.",
      },
    ],
  },

  contact: {
    heading: ["Have a Project", "in Mind?"],
    subheading: "Let's create something meaningful.",
    intro:
      "Whether it is a shoot, a campaign, a brand identity or a full content system, message me directly on WhatsApp or Instagram.",
    /** Message that is already typed when WhatsApp opens. */
    whatsappText: "Hi Sohaib, I saw your website and I have a project in mind.",
  },
} as const;

/**
 * VIDEO EDITING section on the homepage: vertical reels.
 * Same clips as src/data/videos.ts: clip(file name, brand, width, height).
 * They loop silently; clicking one plays the full video with sound.
 */
export const reels: DesignImage[] = [
  clip("edit-1", "Edge 25", 1080, 1920),
  clip("verminator-1", "Verminator", 1080, 1920),
  clip("dr-affan-8", "Dr Affan", 1080, 1920),
  clip("nutrablend-1", "NutraBlend", 1080, 1920),
  clip("rangjhaa-4", "Rangjhaa", 1080, 1920),
];

/**
 * FASHION DESIGNS section on the homepage (just before Video Editing): cards
 * that swipe across the screen as you scroll. Click opens the full view.
 * Files in /public/images/fashion/. w/h = real size of the image, so nothing is cropped.
 */
export const fashionDesigns: DesignImage[] = [
  { src: "/images/fashion/01.webp", w: 1493, h: 2000 },
  { src: "/images/fashion/02.webp", w: 1122, h: 1402 },
  { src: "/images/fashion/03.webp", w: 1493, h: 2000 },
  { src: "/images/fashion/04.webp", w: 1122, h: 1402 },
  { src: "/images/fashion/05.webp", w: 1493, h: 2000 },
  { src: "/images/fashion/06.webp", w: 1122, h: 1402 },
  { src: "/images/fashion/07.webp", w: 1493, h: 2000 },
  { src: "/images/fashion/08.webp", w: 1122, h: 1402 },
  { src: "/images/fashion/09.webp", w: 1493, h: 2000 },
  { src: "/images/fashion/10.webp", w: 832, h: 1040 },
];

/* VISUAL ARCHIVE images now live per skill in src/data/archive.ts. */

/** Animated statistics. Only use numbers you can stand behind. */
export const stats = [
  { value: 6, suffix: "+", unit: "Years", label: "Combined creative experience" },
  { value: 2, suffix: "", unit: "Brands", label: "Built and scaled" },
  { value: 1000, suffix: "+", unit: "Shoots", label: "Product and lifestyle shoots" },
] as const;

/** The four-step creative process. */
export const processSteps = [
  {
    step: "01",
    title: "Discover",
    text: "Understand the idea, objectives, audience, and creative direction.",
  },
  {
    step: "02",
    title: "Strategize",
    text: "Develop the concept, visual direction, and execution plan.",
  },
  {
    step: "03",
    title: "Create",
    text: "Produce the photography, videography, graphics, and digital content.",
  },
  {
    step: "04",
    title: "Deliver",
    text: "Edit, refine, optimize, and deliver the final creative experience.",
  },
] as const;

/** Main navigation (the black pill). "Let's Connect" is added automatically. */
export const navigation = [
  { label: "Home", href: "/" },
  { label: "About Me", href: "/about" },
] as const;

/** Footer quick links. */
export const quickLinks = [
  { label: "Home", href: "/" },
  { label: "About Me", href: "/about" },
  { label: "Let's Connect", href: "/contact" },
] as const;
