/**
 * TOOLS & SOFTWARE
 * ----------------------------------------------------------------------------
 * Tools are shown as monochrome typographic marks (no colourful brand logos).
 * To add a tool: add it to `tools` with a unique id, then reference the id in a
 * group below and/or in a skill's `tools` list in skills.ts.
 * `mark` is the short glyph shown in the tile (1–2 characters).
 */

export interface Tool {
  id: string;
  name: string;
  mark: string;
  use: string;
}

export const tools = {
  photoshop: { id: "photoshop", name: "Adobe Photoshop", mark: "Ps", use: "Retouching, compositing, campaign visuals" },
  illustrator: { id: "illustrator", name: "Adobe Illustrator", mark: "Ai", use: "Logos, identity systems, vector graphics" },
  capcut: { id: "capcut", name: "CapCut", mark: "Cc", use: "Editing, reels and short-form video" },
  "google-flow": { id: "google-flow", name: "Google Flow", mark: "Gf", use: "AI video generation" },
  higgsfield: { id: "higgsfield", name: "Higgsfield", mark: "Hf", use: "AI video and visual content" },
  claude: { id: "claude", name: "Claude", mark: "Cl", use: "Ideation, scripting and creative planning" },
  meta: { id: "meta", name: "Meta", mark: "Me", use: "Meta Ads, Instagram and Facebook" },
  shopify: { id: "shopify", name: "Shopify", mark: "Sh", use: "Store management and e-commerce" },
} satisfies Record<string, Tool>;

export type ToolId = keyof typeof tools;

export const toolGroups: { title: string; tools: ToolId[] }[] = [
  { title: "Design", tools: ["photoshop", "illustrator"] },
  { title: "Video & Content", tools: ["capcut", "google-flow", "higgsfield"] },
  { title: "Creative & AI", tools: ["claude"] },
  { title: "E-commerce & Marketing", tools: ["meta", "shopify"] },
];

export const getTool = (id: ToolId): Tool => tools[id];
