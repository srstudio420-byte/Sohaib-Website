/**
 * SKILLS
 * ----------------------------------------------------------------------------
 * Drives the homepage Skills tabs AND every /skills/[slug] page.
 * The order of this list = the order of the tabs and the previous/next links.
 *
 * MEDIA: every skill has an `media` block with plain lists of file paths.
 * Leave a list empty and the site shows labelled placeholders. Add paths and
 * they replace the placeholders one by one, e.g.
 *   showcase: ["/images/skills/videography/01.jpg", "/images/skills/videography/02.jpg"]
 *
 *   hero      – main visual on the skill page (image)
 *   heroVideo – optional .mp4 that plays in the hero instead of the image
 *   showcase  – up to 14 images for the animated card arc in the homepage tab
 *   gallery   – images for the gallery section on the skill page
 */

import type { ToolId } from "./tools";
import type { ProjectCategory } from "./projects";

export type SkillSlug =
  | "videography"
  | "content-creation"
  | "graphic-designing"
  | "ecommerce"
  | "meta-ads"
  | "ai-content-creation"
  | "motion-graphics"
  | "photography"
  | "photo-editing"
  | "video-editing";

/** Each hero variant is a different layout for the top of the skill page. */
export type HeroVariant =
  | "cinematic"
  | "editorial"
  | "mosaic"
  | "browser"
  | "phones"
  | "prompt"
  | "compare"
  | "frames"
  | "motion";

export interface Skill {
  slug: SkillSlug;
  title: string;
  /** Big headline on the skill page. */
  tagline: string;
  /** One or two lines, shown in the homepage tab. */
  summary: string;
  /** Longer introduction on the skill page. */
  description: string[];
  tools: ToolId[];
  /** Which /projects filter the "View Projects" button opens. */
  projectCategory: ProjectCategory;
  heroVariant: HeroVariant;
  /** Aspect ratio of the main showcase visual. */
  heroRatio: string;
  capabilitiesTitle: string;
  capabilities: { title: string; text: string }[];
  workflow?: { title: string; text: string }[];
  galleryTitle: string;
  /** Optional list section, e.g. equipment. Items are placeholders to edit. */
  extra?: { title: string; items: string[] };
  related: SkillSlug[];
  media: { hero: string; heroVideo: string; showcase: string[]; gallery: string[] };
}

const emptyMedia = () => ({ hero: "", heroVideo: "", showcase: [] as string[], gallery: [] as string[] });

export const skills: Skill[] = [
  {
    slug: "videography",
    title: "Videography",
    tagline: "Stories Told Through Motion.",
    summary:
      "Brand films, product videos and social content, planned from script to final cut and shot with a clear visual direction.",
    description: [
      "Videography is where the idea becomes something people feel. I plan, direct and shoot video for brands, from product films and lifestyle pieces to short-form content built for social platforms.",
      "Every shoot starts in pre-production: the script, the shot list, locations and the look. On set, the focus is on light, movement and performance. In the edit, it all comes together into a finished story.",
    ],
    tools: ["capcut", "higgsfield", "google-flow"],
    projectCategory: "videography",
    heroVariant: "cinematic",
    heroRatio: "21/9",
    capabilitiesTitle: "Videography Capabilities",
    capabilities: [
      { title: "Brand Films", text: "Short films that introduce a brand, its people and its products." },
      { title: "Product Videos", text: "Clean, detailed product footage for stores, ads and launches." },
      { title: "Social & Short-form", text: "Vertical content shot for reels, stories and short-form platforms." },
      { title: "Shoot Direction", text: "Directing talent, crew and camera to match the creative brief." },
    ],
    workflow: [
      { title: "Pre-production", text: "Concept, script, shot list and moodboard." },
      { title: "Shoot planning", text: "Locations, schedule, equipment and team." },
      { title: "Production", text: "Directing and capturing on set." },
      { title: "Post & delivery", text: "Edit, colour, sound and export for every platform." },
    ],
    galleryTitle: "Behind the Scenes",
    extra: {
      title: "Equipment & Software",
      items: ["Camera body (add model)", "Lenses (add list)", "Lighting kit (add details)", "Audio kit (add details)"],
    },
    related: ["video-editing", "motion-graphics", "content-creation"],
    media: emptyMedia(),
  },
  {
    slug: "content-creation",
    title: "Content Creation",
    tagline: "Content With Intent.",
    summary:
      "Planned, produced and published content for brands: ideas, scripts, shoots and posts that build an audience over time.",
    description: [
      "Good content is a system, not a single post. I plan content around a brand's goals and audience, then produce it across photo, video and design so every piece feels part of the same story.",
      "From concepts and scripts to shooting, editing and publishing, I handle the full production cycle for social media and campaigns.",
    ],
    tools: ["capcut", "photoshop", "claude", "meta"],
    projectCategory: "content-creation",
    heroVariant: "mosaic",
    heroRatio: "4/5",
    capabilitiesTitle: "What I Create",
    capabilities: [
      { title: "Content Strategy", text: "Content pillars, calendars and formats planned around brand goals." },
      { title: "Social Media Content", text: "Reels, carousels, stories and posts produced for each platform." },
      { title: "Campaign Production", text: "Launch and seasonal campaigns, from concept to final assets." },
      { title: "Scripting & Concepts", text: "Hooks, scripts and storyboards that give every video a purpose." },
    ],
    workflow: [
      { title: "Plan", text: "Goals, audience and content pillars." },
      { title: "Script", text: "Concepts, hooks and storyboards." },
      { title: "Produce", text: "Shoot, design and edit." },
      { title: "Publish", text: "Schedule, post and review." },
    ],
    galleryTitle: "Content Gallery",
    related: ["meta-ads", "videography", "photography"],
    media: emptyMedia(),
  },
  {
    slug: "graphic-designing",
    title: "Graphic Designing",
    tagline: "Visual Identity. Creative Expression.",
    summary:
      "Brand identities, social media creatives, campaign visuals and print assets designed with a strong, consistent visual language.",
    description: [
      "Design is how a brand is recognised before a single word is read. I create identities and visual systems that stay consistent from a logo to a social post to a printed piece.",
      "My design work spans brand identities, social media creatives, campaign visuals, and digital and print assets for brands and agencies.",
    ],
    tools: ["photoshop", "illustrator"],
    projectCategory: "graphic-design",
    heroVariant: "mosaic",
    heroRatio: "1/1",
    capabilitiesTitle: "Design Disciplines",
    capabilities: [
      { title: "Brand Identity", text: "Logos, type, colour and the rules that hold a brand together." },
      { title: "Social Media Design", text: "Templates and creatives that keep a feed consistent and recognisable." },
      { title: "Marketing Creatives", text: "Campaign key visuals, banners and promotional graphics." },
      { title: "Digital Graphics", text: "Web graphics, presentations, packaging and print-ready files." },
    ],
    galleryTitle: "Featured Design Work",
    related: ["content-creation", "motion-graphics", "photo-editing"],
    media: emptyMedia(),
  },
  {
    slug: "ecommerce",
    title: "E-commerce",
    tagline: "Building Digital Stores That Sell.",
    summary:
      "Shopify store management, store design, product listings and brand development for fashion and lifestyle brands.",
    description: [
      "I have managed e-commerce operations for my own clothing brand and worked on online growth for a leather brand. That means the store, the products, the visuals and the day-to-day running of it all.",
      "I bring together store design, product management and creative content so the shopping experience looks premium and works smoothly.",
    ],
    tools: ["shopify", "meta", "photoshop"],
    projectCategory: "ecommerce",
    heroVariant: "browser",
    heroRatio: "16/10",
    capabilitiesTitle: "E-commerce Services",
    capabilities: [
      { title: "Shopify Store Management", text: "Day-to-day store operations, orders, collections and settings." },
      { title: "Store Design", text: "Theme customisation and layouts that reflect the brand." },
      { title: "Product Management", text: "Product photography, descriptions, variants and collections." },
      { title: "Store Optimization", text: "Clearer navigation, faster pages and better product presentation." },
      { title: "Brand Development", text: "Positioning, identity and content that give a store its character." },
    ],
    galleryTitle: "E-commerce Projects",
    related: ["meta-ads", "photography", "content-creation"],
    media: emptyMedia(),
  },
  {
    slug: "meta-ads",
    title: "Meta Ads",
    tagline: "Creative That Performs.",
    summary:
      "Ad creatives and campaigns for Facebook and Instagram, built around clear messaging, strong visuals and continuous testing.",
    description: [
      "Paid social works best when the creative and the campaign are planned together. I produce ad creatives for Meta platforms and set up campaigns that match the message to the audience.",
      "From static and video ads to stories and reels placements, every format is designed for how people actually scroll.",
    ],
    tools: ["meta", "photoshop", "capcut"],
    projectCategory: "ecommerce",
    heroVariant: "phones",
    heroRatio: "9/16",
    capabilitiesTitle: "Meta Ads Services",
    capabilities: [
      { title: "Ad Creatives", text: "Static, carousel and video ads designed for Facebook and Instagram." },
      { title: "Placements & Formats", text: "Feed, stories and reels versions produced for each placement." },
      { title: "Audience & Messaging", text: "Angles and copy written for the people the brand wants to reach." },
      { title: "Testing & Iteration", text: "Creative variations to learn what works and refine from there." },
    ],
    galleryTitle: "Ad Creative Gallery",
    related: ["ecommerce", "content-creation", "graphic-designing"],
    media: emptyMedia(),
  },
  {
    slug: "ai-content-creation",
    title: "AI Content Creation",
    tagline: "Creative Possibilities, Without Limits.",
    summary:
      "AI-generated images and video, directed with the same eye for story and composition as a real production.",
    description: [
      "AI opens up shots, worlds and ideas that would be impossible or impractical to produce. I use AI tools as part of a creative workflow, directing them with a clear concept, references and a strong visual taste.",
      "The result is AI imagery and video that feels considered and on-brand, not generic.",
    ],
    tools: ["google-flow", "higgsfield", "claude"],
    projectCategory: "ai-content",
    heroVariant: "prompt",
    heroRatio: "1/1",
    capabilitiesTitle: "AI Creative Services",
    capabilities: [
      { title: "AI Image Creation", text: "Concept art, campaign visuals and product scenes generated with AI." },
      { title: "AI Video Creation", text: "AI-generated clips and sequences for ads, reels and storytelling." },
      { title: "Visual Storytelling", text: "Turning a narrative into a consistent series of AI visuals." },
      { title: "AI Production Workflow", text: "Prompting, iteration, selection and finishing in post." },
    ],
    workflow: [
      { title: "Concept", text: "Idea, references and visual rules." },
      { title: "Generate", text: "Prompting and iteration across tools." },
      { title: "Curate", text: "Selecting the strongest results." },
      { title: "Finish", text: "Editing, retouching and delivery." },
    ],
    galleryTitle: "Featured AI Work",
    related: ["motion-graphics", "content-creation", "video-editing"],
    media: emptyMedia(),
  },
  {
    slug: "motion-graphics",
    title: "Motion Graphics",
    tagline: "Design, Set in Motion.",
    summary:
      "Animated graphics, kinetic typography and brand motion that add rhythm and energy to content.",
    description: [
      "Motion gives design a voice. I animate type, graphics and brand elements so they work in video, reels and ads with the same consistency as the static identity.",
      "From animated social posts to titles and product animations, motion is used to guide attention and make content feel alive.",
    ],
    tools: ["capcut", "illustrator", "higgsfield"],
    projectCategory: "motion-graphics",
    heroVariant: "motion",
    heroRatio: "16/9",
    capabilitiesTitle: "Motion Capabilities",
    capabilities: [
      { title: "Animated Social Content", text: "Motion posts, reels graphics and animated carousels." },
      { title: "Kinetic Typography", text: "Type that moves with the rhythm of the edit." },
      { title: "Brand Motion", text: "Animated logos, intros, outros and motion guidelines." },
      { title: "Product Animations", text: "Graphic overlays and animated product highlights." },
    ],
    galleryTitle: "Motion Reel",
    related: ["video-editing", "graphic-designing", "ai-content-creation"],
    media: emptyMedia(),
  },
  {
    slug: "photography",
    title: "Photography",
    tagline: "Capturing Moments. Creating Stories.",
    summary:
      "Product, lifestyle and brand photography with a considered approach to light, styling and composition.",
    description: [
      "Photography is at the core of my work. I shoot product, lifestyle and brand imagery that gives a brand a recognisable visual identity across its store, social media and campaigns.",
      "Every shoot is planned around the story: the styling, the light, the setting and the final use of each image.",
    ],
    tools: ["photoshop"],
    projectCategory: "photography",
    heroVariant: "editorial",
    heroRatio: "4/5",
    capabilitiesTitle: "Photography Styles",
    capabilities: [
      { title: "Product Photography", text: "Clean, detailed studio images for stores, catalogues and ads." },
      { title: "Lifestyle Photography", text: "Products in real settings, worn and used by real people." },
      { title: "Brand Photography", text: "Image libraries that define how a brand looks." },
      { title: "Creative Photography", text: "Concept-led images with a strong artistic direction." },
    ],
    galleryTitle: "Featured Shoots",
    related: ["photo-editing", "videography", "ecommerce"],
    media: emptyMedia(),
  },
  {
    slug: "photo-editing",
    title: "Photo Editing",
    tagline: "Refined to the Last Pixel.",
    summary:
      "Retouching, colour grading and compositing that bring out the best in every image while keeping it natural.",
    description: [
      "The edit is where a photograph is finished. I retouch, grade and composite images so a full set feels consistent, polished and true to the brand.",
      "For e-commerce, that also means clean backgrounds, accurate colour and images prepared for every platform.",
    ],
    tools: ["photoshop"],
    projectCategory: "photography",
    heroVariant: "compare",
    heroRatio: "3/2",
    capabilitiesTitle: "Editing Services",
    capabilities: [
      { title: "Retouching", text: "Skin, product and detail retouching that stays natural." },
      { title: "Colour Grading", text: "A consistent look across a full shoot or campaign." },
      { title: "Compositing", text: "Combining images into one seamless, creative visual." },
      { title: "E-commerce Image Prep", text: "Background clean-up, sizing and export for stores." },
    ],
    galleryTitle: "Before & After Gallery",
    related: ["photography", "graphic-designing", "ecommerce"],
    media: emptyMedia(),
  },
  {
    slug: "video-editing",
    title: "Video Editing",
    tagline: "Every Frame Has a Purpose.",
    summary:
      "Editing, post-production and short-form content with tight pacing, clean sound and a clear story.",
    description: [
      "Editing decides how a story is told. I cut footage into pieces with rhythm and intent, from commercial edits to reels built to hold attention in the first second.",
      "Post-production covers the full finish: pacing, colour, sound, titles and exports for every platform.",
    ],
    tools: ["capcut", "higgsfield"],
    projectCategory: "videography",
    heroVariant: "frames",
    heroRatio: "16/9",
    capabilitiesTitle: "Editing Capabilities",
    capabilities: [
      { title: "Editing Style", text: "Rhythm-driven cuts that match the brand and the platform." },
      { title: "Post-production", text: "Colour, sound design, titles and final mastering." },
      { title: "Reels & Short-form", text: "Vertical edits with hooks, captions and pace for social." },
      { title: "Commercial Editing", text: "Product films, ads and campaign edits." },
    ],
    galleryTitle: "Featured Videos",
    related: ["videography", "motion-graphics", "content-creation"],
    media: emptyMedia(),
  },
];

export const getSkill = (slug: string) => skills.find((s) => s.slug === slug);

export const getSkillNeighbours = (slug: SkillSlug) => {
  const i = skills.findIndex((s) => s.slug === slug);
  return {
    prev: skills[(i - 1 + skills.length) % skills.length],
    next: skills[(i + 1) % skills.length],
  };
};

export const skillIndex = (slug: SkillSlug) =>
  String(skills.findIndex((s) => s.slug === slug) + 1).padStart(2, "0");
