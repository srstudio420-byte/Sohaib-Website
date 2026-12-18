# Design blueprint — homepage rebuilt after prathamfolio.com

**Sources (Dec 18 update):** a 40-second screen recording of the reference homepage that you supplied, studied as
81 still frames (2 per second; sound was not used). Earlier inputs were the page text and 13 screenshots.
The live site's DOM, CSS and animation code could not be inspected from this environment, so timings and
easing are matched by eye, not copied. Colours were sampled from the frames. Copy, images and code are your own.

## Section sequence (same order as the reference)
| # | Reference | This site | Implementation |
|---|---|---|---|
| 1 | Black pill nav + orange "Let's Connect" | `Navbar` | fixed, centred; hides on scroll down; mobile dropdown |
| 2 | Hero: giant name behind cut-out photo, floating flowers, "Hello I'm…" | `home/HeroIntro` | letter rise, decor springs in + mouse parallax + slow spin; fades to white |
| 3 | Centred intro paragraph + brown "More About Me" pill | `home/IntroStatement` | words brighten from 12% to 100% opacity on scroll |
| 4 | "What I can Help you with?" 4 cards | `home/ServicesFan` | pinned: cards rise tilted, labels fill, then straighten into a spaced row; background white → cream |
| 5 | "Visual Archive" with flying posters and blue folders | `home/VisualArchive` | now SIX sections (Designing, Videography, Photography, Motion Graphics, Talking Head, AI Videos); each pins its skill name while 8 images + 4 of that skill's 3D objects fly up. Data: `src/data/archive.ts` |
| 6 | "My Creative Toolkit" polaroids on black | `home/ToolkitDrop` | matter-js physics drop on view, drag & throw on desktop, scroll never captured |
| 7 | "Beyond the Visuals" + 4 tabs | `home/BeyondVisuals` | heading slides in from the right; each tab has its own layout (2×2 grid, pair, row of 4, glowing product cut-outs) |
| 8 | "VideoEditing" + reels, then orange CTA | `home/VideoFinale` | letters zoom in one by one; reels rise into a row; background floods orange for "Have a Project in Mind?", then back to white |
| 9 | White footer | `Footer` | three-line tagline, orange headings, huge light-grey name, location / © / rights row |

Not reproduced on purpose: the reference's "please view on desktop" notice. This site is fully responsive instead.

## Tokens

**Dec 19 update: colour theme is now Bordo `#6C151E`, Green `#0F3D3A`, Cream `#F5DABF` (see `src/app/globals.css`). The orange values below are the old theme.**

- Font: **Poppins** only (300–700). Headings semibold/bold, tracking −0.045 to −0.06em.
- Colours: cream `#F2E7DA`, taupe `#A4988B`, orange `#FF7F00`, black, white, cloud `#EAEAEA`, smoke `#262626`, brown `#5E2F00`, ink `#4A4541`.
- Card gradients: blue `#00C6FF→#0033AA`, green `#00B86B→#00B4E0`, pink `#FF2D95→#FF6A3D`, yellow `#FFE600→#FF6A00`.
- Cursor: small black dot that grows into an 80px translucent grey circle over links.
- CTA orange `#FF8A1F`, CTA heading `#5A2B00`, footer name `#EBE9E6`, footer headings `#F7931E`, intro pill `#412704`.

## Responsive
Tested at 1920, 1440, 1024, 768, 430, 390 and 375 px wide: no horizontal overflow. Below 768px the service
cards sit in a 2×2 grid (no pin), the nav collapses to a menu button + Let's Connect, and toolkit cards are not draggable (touch scrolling stays free).
