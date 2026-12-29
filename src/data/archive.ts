import { featuredDesigns, type DesignImage } from "./designs";
import { featuredPhotos } from "./photos";
import { featuredAiVideos, featuredMotion, featuredTalkingHeads, featuredVideos } from "./videos";

/**
 * VISUAL ARCHIVE — six homepage sections, one per skill.
 * ----------------------------------------------------------------------------
 * Each section works the same way: its big title stays pinned while your work
 * and a 3D object (folder, camera, mic...) fly up past it at different speeds.
 *
 *   - title:   the big word shown behind the images
 *   - object:  which built-in 3D-style icon is used until you add a real one
 *   - objectImage: your own 3D render as a TRANSPARENT PNG, e.g.
 *              "/images/archive/objects/videography.png"
 *              Empty ("") = the built-in icon is shown instead.
 *   - images:  your work for this skill, e.g. { src: "/images/archive/videography/01.jpg", w: 1600, h: 2000 }
 *              Up to 16 are shown. An empty section shows labelled placeholders.
 */

export type ArchiveObject = "folder" | "cinema-camera" | "camera" | "motion" | "mic" | "ai";

export interface ArchiveSection {
  slug: string;
  title: string;
  object: ArchiveObject;
  objectImage: string;
  images: DesignImage[];
}

export const archiveSections: ArchiveSection[] = [
  { slug: "designing", title: "Designing", object: "folder", objectImage: "/images/archive/objects/designing.webp", images: featuredDesigns },
  { slug: "videography", title: "Videography", object: "cinema-camera", objectImage: "/images/archive/objects/videography.webp", images: featuredVideos },
  { slug: "photography", title: "Photography", object: "camera", objectImage: "/images/archive/objects/photography.webp", images: featuredPhotos },
  { slug: "motion-graphics", title: "Motion Graphics", object: "motion", objectImage: "/images/archive/objects/motion-graphics.webp", images: featuredMotion },
  { slug: "talking-head", title: "Talking Head", object: "mic", objectImage: "/images/archive/objects/talking-head.webp", images: featuredTalkingHeads },
  { slug: "ai-videos", title: "AI Videos", object: "ai", objectImage: "/images/archive/objects/ai-videos.webp", images: featuredAiVideos },
];
