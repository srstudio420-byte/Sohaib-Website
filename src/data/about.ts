/**
 * ABOUT PAGE
 * ----------------------------------------------------------------------------
 * All text on the About page. Facts come from the CV; edit freely.
 */

/** Skill bars. `level` is the bar length (0–100), `label` sits on the right. */
export const skillBars: { name: string; label: string; level: number }[] = [
  { name: "Graphic Designing", label: "6 yrs", level: 92 },
  { name: "Photography & Videography", label: "4 yrs", level: 88 },
  { name: "Video Editing", label: "4+ yrs", level: 82 },
  { name: "Content Creation", label: "4 yrs", level: 78 },
  { name: "Brand Marketing", label: "3 yrs", level: 72 },
  { name: "Team Management", label: "3 yrs", level: 72 },
  { name: "AI Video Making", label: "Now", level: 70 },
  { name: "Motion Graphics", label: "Now", level: 66 },
  { name: "Shopify Store Mgmt.", label: "Intermediate", level: 60 },
  { name: "Sales & Customer Handling", label: "2 yrs", level: 55 },
];

/** Running band of strengths (from the CV). */
export const strengths = [
  "Creative problem solving",
  "Leadership & team management",
  "Fast learner, highly adaptable",
  "Multitasking under pressure",
  "Strong social media presence",
];

/** "How I work": three steps. */
export const process = [
  { word: "Idea.", text: "Every project starts with the brief, the audience and one clear thing it has to say." },
  { word: "Shoot.", text: "Scripts, shot lists, sets and direction, then I am behind the camera making it happen." },
  { word: "Ship.", text: "Edit, design, AI and motion polish, delivered on time and ready to post or sell." },
];

/** "What I care about": three values. */
export const values = [
  { title: "Story over noise.", text: "A frame should make you feel one thing clearly, not try to say everything at once." },
  { title: "Craft in every detail.", text: "Light, pacing, type and colour are decided together, so the final piece feels intentional." },
  { title: "Work that performs.", text: "I have run my own brands, so I make visuals that look good and also sell." },
];

/** Headline numbers (same as the CV highlights). */
export const aboutStats = [
  { value: 6, suffix: "+", label: "Years across marketing, e-commerce, design & content" },
  { value: 2, suffix: "", label: "Brands built & scaled, from identity to storefront" },
  { value: 1000, suffix: "+", label: "Product & lifestyle shoots for brands and influencers" },
];
