# Creative Director Portfolio

A multi-page portfolio built with **Next.js 16 (App Router) · React 19 · TypeScript · Tailwind CSS 4 · GSAP · Framer Motion · matter-js · Lucide**. The homepage layout follows prathamfolio.com — see `docs/BLUEPRINT.md`.

**Pages (Dec 19): only Home `/`, About Me `/about` and Let's Connect `/contact`.** The Projects and Skills pages were removed; `projects.ts` still feeds the homepage "Beyond the Visuals" tabs and `skills.ts` the About page list and contact form options. Rows below about project or skill pages no longer apply.

All content lives in **`src/data/`**. You never need to open a React component to change text, images or links.

---

## 1. Run it

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # production build (also type-checks)
npm start
```

Deploy: push to GitHub and import the repo on **Vercel**. No configuration is needed. Set the environment variables from `.env.example` in Vercel → Project → Settings → Environment Variables.

---

## 2. Where to add your content

> Image paths in the data files are written **from `/public`**.
> A file saved at `public/images/profile/portrait.jpg` is written as `"/images/profile/portrait.jpg"`.
> Any image path left as `""` shows a labelled placeholder, so nothing breaks while you fill things in.

| What | File to put it in | Then set this |
|---|---|---|
| **Your name (giant hero text)** | — | `firstName` and `name` in `personal.ts` |
| **Hero cut-out photo** (transparent PNG) | `public/images/profile/cutout.png` | `cutout: "/images/profile/cutout.png"` |
| **Floating hero decorations** (transparent PNGs) | `public/images/decor/` | `heroDecor: [...]` (empty = orange suns) |
| **Visual Archive images** (6 sections, one per skill) | `public/images/archive/<section>/01.jpg` | `images: [...]` of that section in `src/data/archive.ts` |
| **Visual Archive 3D objects** (transparent PNG) | `public/images/archive/objects/<section>.png` | `objectImage` of that section in `src/data/archive.ts` (empty = built-in icon) |
| **Beyond the Visuals skill buttons** | — | `homeProjectTabs` in `src/data/projects.ts` (a tab shows projects whose `categories` match) |
| **Reels (Video Editing section)** | `public/videos/reels/` | `reels: [...]` in `personal.ts` |
| **Service cards** | — | `src/data/services.ts` |
| **Toolkit icons** (optional) | `public/icons/` | `icon` on each tool in `tools.ts` |
| **Logo** | `public/images/logo.svg` (or .png) | `logo: "/images/logo.svg"` in `src/data/personal.ts` |
| **Hero photograph** (4:5 works best) | `public/images/profile/portrait.jpg` | `portrait: "/images/profile/portrait.jpg"` in `personal.ts` |
| **About page photograph** | `public/images/profile/about.jpg` | `aboutPortrait: "/images/profile/about.jpg"` |
| **Your name, email, intro text, stats, process** | — | `src/data/personal.ts` |
| **Skill images** (tab card arc, skill page hero + gallery) | `public/images/skills/<skill-slug>/` | the `media` block of that skill in `src/data/skills.ts` |
| **Skill hero video** | `public/videos/<skill-slug>.mp4` | `media.heroVideo` in `skills.ts` |
| **Project thumbnails / covers** | `public/images/projects/<project-slug>/cover.jpg` | `cover` in `src/data/projects.ts` |
| **Project gallery images** | `public/images/projects/<project-slug>/01.jpg …` | `gallery: [...]` in `projects.ts` |
| **Project videos** | `public/videos/projects/<project-slug>.mp4` | `video` in `projects.ts` |
| **Social media links** | — | `src/data/social-links.ts` |
| **Contact email** | — | `email` in `personal.ts` |
| **Tools** | — | `src/data/tools.ts` |
| **Experience timeline** | — | `src/data/experience.ts` |

### Skill media example (`src/data/skills.ts`)

```ts
media: {
  hero: "/images/skills/photography/hero.jpg",
  heroVideo: "",                                  // optional .mp4
  showcase: [                                     // up to 14 cards in the homepage tab
    "/images/skills/photography/01.jpg",
    "/images/skills/photography/02.jpg",
  ],
  gallery: [                                      // gallery section on /skills/photography
    "/images/skills/photography/g01.jpg",
  ],
},
```
Replace `media: emptyMedia(),` with a block like this.

### Adding a real project (`src/data/projects.ts`)

The 8 entries there are **empty slots**, not real work. Edit one (or copy it) and set `title`, `year`, `client`, `role`, `description`, `categories`, `skills`, `cover`, `gallery`, and set **`placeholder: false`**. That removes the "Empty slot" label and adds the page to the sitemap. `featured: true` shows it on the homepage.

Project categories used by the `/projects` filter: `photography`, `videography`, `graphic-design`, `brand-identity`, `content-creation`, `motion-graphics`, `ai-content`, `ecommerce`.

---

## 3. Contact form

The form validates input and posts to `src/app/api/contact/route.ts`.

- **No backend set (default):** the visitor is told clearly that the message was **not** sent, and gets a one-click email fallback with their text pre-filled. It never pretends to send.
- **To connect it:** set `CONTACT_WEBHOOK_URL` to any endpoint that accepts a JSON POST (Formspree, Make, Zapier, n8n, your own API). The payload is `{ name, email, projectType, message, submittedAt }`.
- To send email directly (Resend, SendGrid…), replace the `fetch(webhook…)` call in the route.

---

## 4. Site structure

```
/                         Home (hero + 3D, about, skills tabs, works, experience, tools, numbers, process, contact)
/about                    About
/skills                   Skills index
/skills/[slug]            10 dedicated skill pages (videography, content-creation, graphic-designing,
                          ecommerce, meta-ads, ai-content-creation, motion-graphics, photography,
                          photo-editing, video-editing)
/projects                 Filterable gallery (?category=photography etc.)
/projects/[slug]          Project detail
/contact                  Contact page + form
/sitemap.xml /robots.txt  Generated from the data files
```

```
src/
  app/            routes, layout, SEO (sitemap, robots, Open Graph image)
  components/     Navbar, Footer, Hero, SkillTabs, SkillCard, ProjectCard, ProjectGallery,
                  ExperienceTimeline, ToolsGrid, Statistics, ContactForm, PageTransition,
                  SectionHeading, CustomCursor, home/*, skill/*, three/HeroScene, ui/*
  data/           personal.ts, skills.ts, projects.ts, experience.ts, tools.ts, social-links.ts
public/
  images/ profile, projects, photography, videography, graphic-design, ai-content,
          motion-graphics, skills/<slug>
  videos/ projects
  models/ icons/
```

## 5. Design system

See `docs/BLUEPRINT.md` for the section-by-section spec, colours and animation details.
Fonts: Poppins only. Colours live in `src/app/globals.css` (`cream`, `taupe`, `orange`, ...).
Everything respects `prefers-reduced-motion`.
