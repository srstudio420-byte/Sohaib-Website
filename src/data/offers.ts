/**
 * SERVICES I OFFER - the stacking cards on the About page.
 *   points: short list of what is included
 *   shots:  three pieces of real work (the middle one sits in front).
 *           `video` = silent loop, `src` = image or video poster.
 */
export interface Shot {
  src: string;
  video?: string;
}

export interface Offer {
  title: string;
  text: string;
  points: string[];
  shots: [Shot, Shot, Shot];
}

const reel = (id: string): Shot => ({ src: `/videos/poster/${id}.webp`, video: `/videos/preview/${id}.mp4` });
const image = (path: string): Shot => ({ src: `/images/${path}.webp` });

export const offers: Offer[] = [
  {
    title: "Graphic Designing",
    text: "Posts, posters and brand visuals people stop to look at.",
    points: ["Social media posts", "Posters", "Branding", "Packaging"],
    shots: [image("designs/bloom"), image("designs/fashion-speaker"), image("designs/basilico-fresh")],
  },
  {
    title: "Commercial Shoots",
    text: "Product, food and fashion photos that make people want to buy.",
    points: ["Product", "Food", "Fashion", "Lifestyle"],
    shots: [image("photography/straps-three"), image("photography/neon-mirror"), image("photography/strawberry-slice")],
  },
  {
    title: "Videography",
    text: "Planned, directed and filmed, from the script to the last shot.",
    points: ["Brand films", "Reels", "Talking heads", "Fabric & fashion"],
    shots: [reel("dr-affan-3"), reel("zain-jee-7"), reel("rangjhaa-4")],
  },
  {
    title: "Video Editing",
    text: "Clean cuts, captions, motion and sound that keep people watching.",
    points: ["Reels & shorts", "Ads", "Captions", "Motion graphics"],
    shots: [reel("motion-5"), reel("edit-1"), reel("verminator-1")],
  },
  {
    title: "Digital Marketing",
    text: "Content and ads made to bring customers, not only likes.",
    points: ["Meta Ads", "Ad creatives", "Content planning", "Shopify stores"],
    shots: [image("designs/latte-signature"), image("designs/zero-airbuds"), image("designs/crispy-chicken")],
  },
  {
    title: "AI Videos",
    text: "Product films and scenes that would be too big to shoot for real.",
    points: ["Product films", "Ads", "Concept videos", "Reels"],
    shots: [reel("ai-31"), reel("ai-1"), reel("wcf-hardus-viljoen")],
  },
];
