/**
 * TOOLS & SOFTWARE
 * ----------------------------------------------------------------------------
 * Tools are shown as coloured tiles with a short mark, or an `icon` image when set
 * (Canva and Meta use icons in /public/icons; Meta from simple-icons, CC0).
 * To add a tool: add it to `tools` with a unique id, then reference the id in a
 * group below and/or in a skill's `tools` list in skills.ts.
 * `mark` is the short glyph shown in the tile (1–2 characters).
 */

export interface Tool {
  id: string;
  name: string;
  mark: string;
  use: string;
  /** Tile colours on the toolkit polaroid. */
  bg: string;
  fg: string;
  /** Optional icon image, e.g. "/icons/photoshop.svg" (shown instead of the mark). */
  icon?: string;
}

export const tools = {
  photoshop: { id: "photoshop", name: "Adobe Photoshop", mark: "Ps", use: "Retouching, compositing, campaign visuals", bg: "#001e36", fg: "#31a8ff" },
  illustrator: { id: "illustrator", name: "Adobe Illustrator", mark: "Ai", use: "Logos, identity systems, vector graphics", bg: "#330000", fg: "#ff9a00" },
  capcut: { id: "capcut", name: "CapCut", mark: "Cc", use: "Editing, reels and short-form video", bg: "#ffffff", fg: "#000000" },
  "google-flow": { id: "google-flow", name: "Google Flow", mark: "Gf", use: "AI video generation", bg: "#1a73e8", fg: "#ffffff" },
  higgsfield: { id: "higgsfield", name: "Higgsfield", mark: "Hf", use: "AI video and visual content", bg: "#111111", fg: "#d7ff3a" },
  claude: { id: "claude", name: "Claude", mark: "Cl", use: "Ideation, scripting and creative planning", bg: "#f0eee6", fg: "#d97757" },
  canva: { id: "canva", name: "Canva", mark: "Ca", use: "Quick social designs and templates", bg: "#ffffff", fg: "#7d2ae8", icon: "/icons/canva.svg" },
  meta: { id: "meta", name: "Meta", mark: "Me", use: "Meta Ads, Instagram and Facebook", bg: "#ffffff", fg: "#0866ff", icon: "/icons/meta.svg" },
  shopify: { id: "shopify", name: "Shopify", mark: "Sh", use: "Store management and e-commerce", bg: "#95bf47", fg: "#ffffff" },
} satisfies Record<string, Tool>;

export type ToolId = keyof typeof tools;

export const toolGroups: { title: string; tools: ToolId[] }[] = [
  { title: "Design", tools: ["photoshop", "illustrator", "canva"] },
  { title: "Video & Content", tools: ["capcut", "google-flow", "higgsfield"] },
  { title: "Creative & AI", tools: ["claude"] },
  { title: "E-commerce & Marketing", tools: ["meta", "shopify"] },
];

export const getTool = (id: ToolId): Tool => tools[id];
