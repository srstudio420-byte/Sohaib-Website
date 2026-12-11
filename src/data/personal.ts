/**
 * PERSONAL DETAILS
 * ----------------------------------------------------------------------------
 * Everything about you lives here. Change a value and it updates across the
 * whole site. Image paths are relative to /public (e.g. "/images/profile/me.jpg").
 * Leave an image path empty ("") to show the styled placeholder instead.
 */

export const personal = {
  /** Your name, shown in the footer, page titles and SEO. */
  name: "Your Name",
  /** Short role line used in the navbar logo fallback and metadata. */
  role: "Creative Director & Content Creator",
  /** Monogram shown when no logo image is set (2–3 characters work best). */
  monogram: "YN",
  /** Logo image, e.g. "/images/logo.svg". Empty = monogram placeholder. */
  logo: "",
  /** Main hero / about photograph, e.g. "/images/profile/portrait.jpg" (4:5 works best). */
  portrait: "",
  /** Second photograph used on the About page (optional). */
  aboutPortrait: "",
  /** Contact email (also used by the mailto fallback on the contact form). */
  email: "hello@example.com",
  location: "Available worldwide · Remote & on-site",
  /** Public URL of the site. Can also be set with NEXT_PUBLIC_SITE_URL. */
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL || "https://yourdomain.com",

  hero: {
    label: "Creative Director / Content Creator",
    headline: ["Turning Ideas", "Into Visual", "Experiences."],
    statement: ["Creativity.", "Storytelling.", "Visual Impact."],
    description:
      "I create meaningful digital experiences through visual storytelling, creative direction, photography, videography, content production, and e-commerce.",
    primaryCta: { label: "Explore My Work", href: "/projects" },
    secondaryCta: { label: "Let's Connect", href: "/contact" },
  },

  intro: {
    heading: "More Than Just Creativity.",
    lead: "A multidisciplinary creative working across the full arc of a project, from the first idea to the final frame.",
    paragraphs: [
      "I am a Creative Director and Content Creator with experience across filmmaking, content creation, photography, videography, graphic design, post-production, e-commerce, brand building, and digital marketing.",
      "My experience covers the complete creative process, from pre-production and scripting to shoot planning, directing, editing, design, and final delivery.",
      "I also have experience managing teams, communicating with clients, developing brands, and managing e-commerce operations.",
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
    heading: ["Have a project", "in mind?"],
    subheading: "Let's create something meaningful.",
    intro:
      "Whether it is a shoot, a campaign, a brand identity or a full content system, tell me about it. I usually reply within a couple of working days.",
  },
} as const;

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

/** Main navigation. "/#skills" scrolls to the homepage skills section. */
export const navigation = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Skills", href: "/#skills" },
  { label: "Experience", href: "/#experience" },
  { label: "Projects", href: "/projects" },
  { label: "Contact", href: "/contact" },
] as const;
