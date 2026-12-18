# Design blueprint — homepage rebuilt after prathamfolio.com

**Sources:** the reference page's content structure (read via web fetch) and the 13 screenshots you supplied.
Direct browser inspection of the live site (DOM, CSS, animation code) was **not possible** from this
environment: the host is blocked for the cloud sandbox and the desktop browser pane was unavailable.
The reference is an Elementor (WordPress) site; the page shows no sign of WebGL/Three.js.
Colours were sampled from your screenshots. Section copy, images and code are your own, not copied.

## Section sequence (same order as the reference)
| # | Reference | This site | Implementation |
|---|---|---|---|
| 1 | Black pill nav + orange "Let's Connect" | `Navbar` | fixed, centred; hides on scroll down; mobile dropdown |
| 2 | Hero: giant name behind cut-out photo, floating flowers, "Hello I'm…" | `home/HeroIntro` | letter-by-letter rise, photo rises, decor springs in + mouse parallax + slow spin, scroll parallax |
| 3 | "What I can Help you with?" 4 tilted cards | `home/ServicesFan` | GSAP pinned scroll: cards rise and tilt, labels fill with gradient, background white → cream |
| 4 | Visual archive (image grid) | `home/VisualArchive` | 3 rows, scroll-scrubbed in opposite directions |
| 5 | "My Creative Toolkit" polaroids on black | `home/ToolkitDrop` | matter-js physics drop on view, drag & throw on desktop, scroll never captured |
| 6 | "Beyond the Visuals" + category pills + project grid | `home/BeyondVisuals` | giant text slides with scroll, orange-glow active pill, animated grid swap |
| 7 | Label designs pair + link | `home/FeaturedDesigns` | 2 image slots + outline button |
| 8 | "VideoEditing" + reels | `home/VideoEditing` | sticky giant word, reels scroll up over it |
| 9 | Orange CTA band | `ContactCTA` | rounded inset opens to full bleed on scroll |
| 10 | Footer | `Footer` | quick links, skills, socials, © |

Not reproduced on purpose: the reference's "please view on desktop" notice. This site is fully responsive instead.

## Tokens
- Font: **Poppins** only (300–700). Headings semibold/bold, tracking −0.045 to −0.06em.
- Colours: cream `#F2E7DA`, taupe `#A4988B`, orange `#FF7F00`, black, white, cloud `#EAEAEA`, smoke `#262626`, brown `#5E2F00`, ink `#4A4541`.
- Card gradients: blue `#00C6FF→#0033AA`, green `#00B86B→#00B4E0`, pink `#FF2D95→#FF6A3D`, yellow `#FFE600→#FF6A00`.
- Cursor: dot with `mix-blend-difference` (black on light, white on dark), grows over links.

## Responsive
Tested at 1920, 1440, 1024, 768, 430, 390 and 375 px wide: no horizontal overflow. Below 768px the service
cards sit in a 2×2 grid (no pin), the nav collapses to a menu button + Let's Connect, and toolkit cards are not draggable (touch scrolling stays free).
