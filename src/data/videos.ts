import type { DesignImage } from "./designs";

/**
 * VIDEOS - written by _Studio/video-web/publish.py (run it again after adding videos).
 *  - featuredVideos: the chosen ones, shown in the Visual Archive "Videography" section.
 *  - videoGallery:   the rest, shown in the "Videography" tab (Beyond the Visuals).
 *  - featuredAiVideos / aiGallery: the same two lists for "AI Videos".
 *  - featuredTalkingHeads / talkingHeadGallery: the same for "Talking Head".
 *  - featuredMotion / motionGallery: the same for "Motion Graphics".
 * Tiles loop a short silent preview; clicking plays the full 1080p video with sound.
 * Full videos load from NEXT_PUBLIC_VIDEO_BASE (video hosting), or /videos/full locally.
 * Until hosting is set, the live site plays the short preview in the big view.
 */
const FULL = process.env.NEXT_PUBLIC_VIDEO_BASE || (process.env.NODE_ENV === "development" ? "/videos/full" : "");

export const clip = (id: string, label: string, w: number, h: number): DesignImage => ({
  src: `/videos/poster/${id}.webp`,
  preview: `/videos/preview/${id}.mp4`,
  video: FULL ? `${FULL}/${id}.mp4` : `/videos/preview/${id}.mp4`,
  label,
  w,
  h,
});

export const featuredVideos: DesignImage[] = [
  clip("zain-jee-7", "Zain Jee", 1080, 1920),
  clip("rangjhaa-4", "Rangjhaa", 1080, 1920),
  clip("dr-affan-3", "Dr Affan", 1080, 1920),
  clip("pasha-fabrics-1", "Pasha Fabrics", 1080, 1920),
  clip("zain-jee-12", "Zain Jee", 1080, 1920),
  clip("dr-nazish-5", "Dr Nazish", 1080, 1920),
  clip("bilal-marth-2", "Bilal Marth", 1080, 1920),
  clip("rangjhaa-1", "Rangjhaa", 1080, 1920),
  clip("zain-jee-9", "Zain Jee", 1080, 1920),
  clip("dr-affan-1", "Dr Affan", 1080, 1920),
  clip("zain-jee-3", "Zain Jee", 1080, 1920),
  clip("rangjhaa-5", "Rangjhaa", 1080, 1920),
  clip("dr-nazish-2", "Dr Nazish", 1080, 1920),
  clip("zain-jee-13", "Zain Jee", 1080, 1920),
  clip("dr-affan-8", "Dr Affan", 1080, 1920),
  clip("zain-jee-14", "Zain Jee", 1080, 1920),
];

export const videoGallery: DesignImage[] = [
  clip("rangjhaa-2", "Rangjhaa", 1080, 1920),
  clip("rahte-maida-1", "Rahte Maida", 1080, 1920),
  clip("organicalz-1", "Organicalz", 1080, 1920),
  clip("nutrablend-1", "NutraBlend", 1080, 1920),
  clip("dr-affan-2", "Dr Affan", 1080, 1920),
  clip("dr-nazish-1", "Dr Nazish", 1080, 1920),
  clip("bilal-marth-1", "Bilal Marth", 720, 1280),
  clip("verminator-1", "Verminator", 1080, 1920),
  clip("zain-jee-1", "Zain Jee", 1920, 1080),
  clip("rangjhaa-3", "Rangjhaa", 1080, 1920),
  clip("rahte-maida-2", "Rahte Maida", 1080, 1920),
  clip("organicalz-2", "Organicalz", 1080, 1920),
  clip("dr-affan-4", "Dr Affan", 1080, 1920),
  clip("dr-nazish-3", "Dr Nazish", 1080, 1920),
  clip("bilal-marth-3", "Bilal Marth", 1080, 1920),
  clip("zain-jee-2", "Zain Jee", 1080, 1920),
  clip("rangjhaa-6", "Rangjhaa", 1080, 1920),
  clip("organicalz-3", "Organicalz", 1080, 1920),
  clip("dr-affan-5", "Dr Affan", 1080, 1920),
  clip("dr-nazish-4", "Dr Nazish", 1080, 1920),
  clip("zain-jee-4", "Zain Jee", 1080, 1920),
  clip("rangjhaa-7", "Rangjhaa", 1080, 1920),
  clip("organicalz-4", "Organicalz", 1080, 1920),
  clip("dr-affan-6", "Dr Affan", 1080, 1920),
  clip("dr-nazish-6", "Dr Nazish", 1080, 1920),
  clip("zain-jee-5", "Zain Jee", 1080, 1920),
  clip("rangjhaa-8", "Rangjhaa", 1080, 1920),
  clip("organicalz-5", "Organicalz", 1080, 1920),
  clip("dr-affan-7", "Dr Affan", 1080, 1920),
  clip("dr-nazish-7", "Dr Nazish", 1080, 1920),
  clip("zain-jee-6", "Zain Jee", 1080, 1920),
  clip("zain-jee-8", "Zain Jee", 1080, 1920),
  clip("zain-jee-10", "Zain Jee", 1080, 1920),
  clip("zain-jee-11", "Zain Jee", 1080, 1920),
];

export const featuredAiVideos: DesignImage[] = [
  clip("ai-1", "Mléko", 1080, 1920),
  clip("ai-31", "Velora", 1080, 1920),
  clip("wcf-hardus-viljoen", "World Cricket Festival", 1080, 1920),
  clip("ai-21", "DarkBlack", 720, 1280),
  clip("ai-17", "Mléko", 1080, 1920),
  clip("ai-33", "Nemora", 1440, 2560),
  clip("wcf-porshi", "World Cricket Festival", 1080, 1920),
  clip("ai-13", "Mléko", 1080, 1920),
  clip("ai-12", "DarkBlack", 1080, 1920),
  clip("ai-30", "Velora", 1080, 1920),
  clip("ai-15", "Mléko", 1080, 1920),
  clip("wcf-ben-cutting", "World Cricket Festival", 1080, 1920),
  clip("ai-22", "DarkBlack", 720, 1280),
  clip("ai-3", "Mléko", 1080, 1920),
  clip("ai-32", "Nemora", 1440, 2560),
  clip("ai-20", "DarkBlack", 960, 720),
];

export const aiGallery: DesignImage[] = [
  clip("ai-2", "Mléko", 1080, 1920),
  clip("ai-6", "Naad Derma", 1080, 1920),
  clip("ai-9", "Zain Jee", 1080, 1920),
  clip("wcf-mustafa-zahid", "World Cricket Festival", 1080, 1920),
  clip("ai-4", "Mléko", 1080, 1920),
  clip("ai-7", "Naad Derma", 1080, 1920),
  clip("ai-10", "Zain Jee", 1080, 1920),
  clip("wcf-pirates", "World Cricket Festival", 1080, 1920),
  clip("ai-5", "Mléko", 1080, 1920),
  clip("ai-8", "Naad Derma", 1080, 1920),
  clip("wcf-irfan-pathan", "World Cricket Festival", 1080, 1920),
  clip("ai-11", "Mléko", 1080, 1920),
  clip("wcf-joe", "World Cricket Festival", 1080, 1920),
  clip("ai-14", "Mléko", 1080, 1920),
  clip("wcf-khalid-shah", "World Cricket Festival", 1080, 1920),
  clip("ai-16", "Mléko", 1080, 1920),
  clip("wcf-samit-patel", "World Cricket Festival", 1080, 1920),
  clip("ai-18", "Mléko", 1080, 1920),
  clip("wcf-tamim-iqbal", "World Cricket Festival", 1080, 1920),
  clip("ai-19", "Mléko", 1080, 1920),
  clip("wcf-usman-khalid", "World Cricket Festival", 1080, 1920),
  clip("ai-23", "Mléko", 2160, 3840),
  clip("wcf-waji-ul-hassan", "World Cricket Festival", 1080, 1920),
  clip("ai-24", "Mléko", 1080, 1920),
  clip("wcf-imran", "World Cricket Festival", 1080, 1920),
  clip("ai-25", "Mléko", 1080, 1920),
  clip("wcf-shah-farooq", "World Cricket Festival", 1080, 1920),
  clip("ai-26", "Mléko", 1080, 1920),
  clip("wcf-xefer", "World Cricket Festival", 1080, 1920),
  clip("ai-27", "Mléko", 1080, 1920),
  clip("wcf-akasa", "World Cricket Festival", 1080, 1920),
  clip("ai-28", "Mléko", 1080, 1920),
  clip("wcf-azmat", "World Cricket Festival", 1080, 1920),
  clip("ai-29", "Mléko", 1080, 1920),
  clip("wcf-dj-islam", "World Cricket Festival", 1080, 1920),
  clip("wcf-elli", "World Cricket Festival", 1080, 1920),
];

export const featuredTalkingHeads: DesignImage[] = [
  clip("talk-8", "Numaish", 720, 1280),
  clip("talk-3", "Amour", 720, 1280),
  clip("talk-9", "Streetfunkers", 1080, 1920),
  clip("talk-14", "", 720, 1280),
  clip("talk-2", "", 576, 1024),
  clip("talk-7", "Streetfunkers", 720, 1280),
  clip("talk-4", "Amour", 720, 1280),
  clip("talk-10", "Numaish", 1280, 720),
  clip("talk-12", "", 360, 640),
  clip("talk-1", "", 360, 640),
  clip("talk-11", "", 360, 640),
  clip("talk-6", "Amour", 360, 640),
  clip("talk-13", "", 360, 640),
  clip("talk-5", "Amour", 360, 640),
];

export const talkingHeadGallery: DesignImage[] = [
  clip("talk-8", "Numaish", 720, 1280),
  clip("talk-3", "Amour", 720, 1280),
  clip("talk-9", "Streetfunkers", 1080, 1920),
  clip("talk-14", "", 720, 1280),
  clip("talk-2", "", 576, 1024),
  clip("talk-7", "Streetfunkers", 720, 1280),
  clip("talk-4", "Amour", 720, 1280),
  clip("talk-10", "Numaish", 1280, 720),
  clip("talk-12", "", 360, 640),
  clip("talk-1", "", 360, 640),
  clip("talk-11", "", 360, 640),
  clip("talk-6", "Amour", 360, 640),
  clip("talk-13", "", 360, 640),
  clip("talk-5", "Amour", 360, 640),
];

export const featuredMotion: DesignImage[] = [
  clip("motion-5", "Why Come Back", 1080, 1920),
  clip("motion-3", "Every Language (Concept)", 1080, 1920),
  clip("motion-2", "One Tap (Concept)", 1920, 1080),
  clip("motion-4", "Bottle", 1080, 1920),
  clip("motion-8", "8 Cities", 1080, 1920),
  clip("motion-6", "60-30-10 Colour Rule", 1920, 1080),
  clip("motion-1", "If You Were a Font", 1080, 1920),
  clip("motion-10", "Visual Hierarchy", 1920, 1080),
  clip("motion-7", "First 3 Seconds", 1920, 1080),
  clip("motion-9", "Font Pairing", 1920, 1080),
];

export const motionGallery: DesignImage[] = [
  clip("motion-5", "Why Come Back", 1080, 1920),
  clip("motion-3", "Every Language (Concept)", 1080, 1920),
  clip("motion-2", "One Tap (Concept)", 1920, 1080),
  clip("motion-4", "Bottle", 1080, 1920),
  clip("motion-8", "8 Cities", 1080, 1920),
  clip("motion-6", "60-30-10 Colour Rule", 1920, 1080),
  clip("motion-1", "If You Were a Font", 1080, 1920),
  clip("motion-10", "Visual Hierarchy", 1920, 1080),
  clip("motion-7", "First 3 Seconds", 1920, 1080),
  clip("motion-9", "Font Pairing", 1920, 1080),
];
