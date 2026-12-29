import raw from "./my-work.json";
import { designGallery, featuredDesigns, type DesignImage } from "./designs";
import { fashionDesigns as fashion } from "./personal";
import { featuredPhotos, photoGallery } from "./photos";
import {
  aiGallery, featuredAiVideos, featuredMotion, featuredTalkingHeads, featuredVideos, motionGallery, talkingHeadGallery, videoGallery,
} from "./videos";

/**
 * Files dropped in public/my-work come first. The main sections hold 16 pieces:
 * when a new one goes on main, the last one moves down to its tab.
 */
const added = raw as unknown as { fashion: DesignImage[] } & Record<Section, { main: DesignImage[]; more: DesignImage[] }>;
export type Section = "designing" | "videography" | "photography" | "motion-graphics" | "talking-head" | "ai-videos";
const MAX = 16;

const join = (s: Section, main: DesignImage[], more: DesignImage[]) => {
  const all = [...added[s].main, ...main];
  return { main: all.slice(0, MAX), more: [...added[s].more, ...all.slice(MAX), ...more] };
};

export const work: Record<Section, { main: DesignImage[]; more: DesignImage[] }> = {
  designing: join("designing", featuredDesigns, designGallery),
  videography: join("videography", featuredVideos, videoGallery),
  photography: join("photography", featuredPhotos, photoGallery),
  "motion-graphics": join("motion-graphics", featuredMotion, motionGallery),
  "talking-head": join("talking-head", featuredTalkingHeads, talkingHeadGallery),
  "ai-videos": join("ai-videos", featuredAiVideos, aiGallery),
};

export const fashionDesigns: DesignImage[] = [...added.fashion, ...fashion];
