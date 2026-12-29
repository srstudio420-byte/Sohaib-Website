/**
 * Reads public/my-work and writes src/data/my-work.json (runs before every dev/build).
 * Drop an image in a folder and it appears on the site. A video needs a cover image
 * with the same name: "zain-jee.mp4" + "zain-jee.jpg".
 * A bad file is skipped with a warning, it never stops the website from building.
 */
import { existsSync, readdirSync, statSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import sharp from "sharp";

const ROOT = "public/my-work";
const IMG = /\.(jpe?g|png|webp|avif)$/i;
const VID = /\.(mp4|webm)$/i;
const base = (f) => f.replace(/\.[^.]+$/, "");
const byName = (a, b) => a.localeCompare(b, "en", { numeric: true });

async function read(folder) {
  const dir = join(ROOT, folder);
  if (!existsSync(dir)) return [];
  const files = readdirSync(dir).filter((f) => statSync(join(dir, f)).isFile()).sort(byName);
  const url = (f) => `/my-work/${folder}/${encodeURIComponent(f)}`;
  const videos = files.filter((f) => VID.test(f));
  const out = [];
  for (const f of files.filter((f) => IMG.test(f))) {
    try {
      const m = await sharp(join(dir, f)).metadata();
      const turned = (m.orientation ?? 1) >= 5;
      const item = { src: url(f), w: turned ? m.height : m.width, h: turned ? m.width : m.height };
      const v = videos.find((x) => base(x).toLowerCase() === base(f).toLowerCase());
      if (v) {
        const label = base(v).replace(/[-_]+/g, " ").replace(/^\d+\s*|\s*\d+$/g, "").replace(/\b\w/g, (c) => c.toUpperCase()).trim();
        Object.assign(item, { preview: url(v), video: url(v), ...(label && { label }) });
      }
      out.push(item);
    } catch {
      console.warn(`[my-work] skipped, not a readable image: ${folder}/${f}`);
    }
  }
  for (const v of videos)
    if (!files.some((f) => IMG.test(f) && base(f).toLowerCase() === base(v).toLowerCase()))
      console.warn(`[my-work] skipped, video has no cover image with the same name: ${folder}/${v}`);
  return out;
}

const data = { fashion: await read("fashion") };
for (const s of ["designing", "videography", "photography", "motion-graphics", "talking-head", "ai-videos"])
  data[s] = { main: await read(`${s}/main`), more: await read(`${s}/more`) };
writeFileSync("src/data/my-work.json", JSON.stringify(data, null, 2) + "\n");
console.log("[my-work] ready");
