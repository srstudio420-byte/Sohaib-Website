/**
 * DESIGNS - all design work (files in /public/images/designs/).
 *  - featuredDesigns: the best 16, shown in the Visual Archive "Designing" section.
 *  - designGallery:   everything else, shown in the "Designing" tab (Beyond the Visuals).
 * w/h keep each image in its real shape (no cropping).
 */

export interface DesignImage {
  src: string;
  w: number;
  h: number;
  /** Videos only: short silent loop for tiles, full video for the big view, brand name. */
  preview?: string;
  video?: string;
  label?: string;
}

export const featuredDesigns: DesignImage[] = [
  { src: "/images/designs/velora-bark.webp", w: 1310, h: 1600 },
  { src: "/images/designs/its-okay.webp", w: 1122, h: 1402 },
  { src: "/images/designs/scorpion.webp", w: 1600, h: 1600 },
  { src: "/images/designs/bloom.webp", w: 1280, h: 1600 },
  { src: "/images/designs/fashion-speaker.webp", w: 1280, h: 1600 },
  { src: "/images/designs/crispy-chicken.webp", w: 1280, h: 1600 },
  { src: "/images/designs/sparco-chameleon.webp", w: 1122, h: 1402 },
  { src: "/images/designs/sohaib-unfiltered.webp", w: 1122, h: 1402 },
  { src: "/images/designs/urban-style.webp", w: 1280, h: 1600 },
  { src: "/images/designs/breaking-bad.webp", w: 1195, h: 1600 },
  { src: "/images/designs/taco.webp", w: 1280, h: 1600 },
  { src: "/images/designs/velora-x.webp", w: 1310, h: 1600 },
  { src: "/images/designs/axion-music.webp", w: 1200, h: 1600 },
  { src: "/images/designs/basilico-fresh.webp", w: 1122, h: 1402 },
  { src: "/images/designs/creative-collage.webp", w: 1066, h: 1600 },
  { src: "/images/designs/style-green.webp", w: 1280, h: 1600 },
];

export const designGallery: DesignImage[] = [
  { src: "/images/designs/water-awareness.webp", w: 1122, h: 1402 },
  { src: "/images/designs/latte-signature.webp", w: 1122, h: 1402 },
  { src: "/images/designs/mcd-classic-double.webp", w: 1254, h: 1254 },
  { src: "/images/designs/basilico-fusilli.webp", w: 1122, h: 1402 },
  { src: "/images/designs/zero-airbuds.webp", w: 1122, h: 1402 },
  { src: "/images/designs/lions-roots.webp", w: 1600, h: 1420 },
  { src: "/images/designs/ultimate-crunch.webp", w: 1280, h: 1600 },
  { src: "/images/designs/fake-people.webp", w: 1141, h: 1600 },
  { src: "/images/designs/streetfunkers-logo.webp", w: 1600, h: 914 },
  { src: "/images/designs/nike-max.webp", w: 1600, h: 1600 },
  { src: "/images/designs/cricket-boundary.webp", w: 1400, h: 700 },
  { src: "/images/designs/khaadi.webp", w: 630, h: 1600 },
  { src: "/images/designs/nemora.webp", w: 1600, h: 808 },
  { src: "/images/designs/sparco-label.webp", w: 1460, h: 1600 },
  { src: "/images/designs/ror-apple.webp", w: 1080, h: 1464 },
  { src: "/images/designs/velora-logos.webp", w: 1310, h: 1600 },
  { src: "/images/designs/screen-child.webp", w: 1122, h: 1402 },
  { src: "/images/designs/spanish-latte-teal.webp", w: 1122, h: 1402 },
  { src: "/images/designs/mcd-meal.webp", w: 1254, h: 1254 },
  { src: "/images/designs/zero-watch.webp", w: 1122, h: 1402 },
  { src: "/images/designs/urdu-calligraphy.webp", w: 1080, h: 1080 },
  { src: "/images/designs/make-it-happen.webp", w: 1280, h: 1600 },
  { src: "/images/designs/requiem.webp", w: 1013, h: 1600 },
  { src: "/images/designs/streetfunkers-crew.webp", w: 1600, h: 914 },
  { src: "/images/designs/nike-jordan.webp", w: 1600, h: 1600 },
  { src: "/images/designs/cricket-future.webp", w: 1400, h: 700 },
  { src: "/images/designs/axion-phones.webp", w: 1600, h: 1302 },
  { src: "/images/designs/style-orange.webp", w: 1280, h: 1600 },
  { src: "/images/designs/sparco-grid.webp", w: 1254, h: 1254 },
  { src: "/images/designs/ror-puff.webp", w: 1053, h: 1600 },
  { src: "/images/designs/velora-wood.webp", w: 1600, h: 998 },
  { src: "/images/designs/leftovers.webp", w: 1087, h: 1447 },
  { src: "/images/designs/specialty-beans.webp", w: 1122, h: 1402 },
  { src: "/images/designs/mcd-craving.webp", w: 1254, h: 1254 },
  { src: "/images/designs/basilico-hold.webp", w: 1122, h: 1402 },
  { src: "/images/designs/zero-headphones.webp", w: 1600, h: 901 },
  { src: "/images/designs/nazm.webp", w: 1600, h: 1000 },
  { src: "/images/designs/good-vibes.webp", w: 1280, h: 1600 },
  { src: "/images/designs/cricket-flexes.webp", w: 1400, h: 700 },
  { src: "/images/designs/axion-board.webp", w: 807, h: 1600 },
  { src: "/images/designs/velora-type.webp", w: 1600, h: 998 },
  { src: "/images/designs/iced-latte.webp", w: 1122, h: 1402 },
  { src: "/images/designs/mcd-double-triple.webp", w: 1254, h: 1254 },
  { src: "/images/designs/drive-your-lane.webp", w: 1280, h: 1600 },
  { src: "/images/designs/cricket-cutouts.webp", w: 1400, h: 700 },
  { src: "/images/designs/axion-grid.webp", w: 1200, h: 1600 },
  { src: "/images/designs/velora-dropper.webp", w: 1056, h: 1600 },
  { src: "/images/designs/bean-to-brew-teal.webp", w: 1122, h: 1402 },
  { src: "/images/designs/mcd-exploded.webp", w: 1254, h: 1254 },
  { src: "/images/designs/good-things.webp", w: 1280, h: 1600 },
  { src: "/images/designs/cricket-app.webp", w: 1400, h: 700 },
  { src: "/images/designs/axion-concept.webp", w: 1200, h: 1600 },
  { src: "/images/designs/velora-billboard.webp", w: 1200, h: 1600 },
  { src: "/images/designs/weekend-treat-teal.webp", w: 1122, h: 1402 },
  { src: "/images/designs/mcd-cheese.webp", w: 1254, h: 1254 },
  { src: "/images/designs/wcf-posters.webp", w: 1400, h: 700 },
  { src: "/images/designs/axion-hero.webp", w: 1600, h: 960 },
  { src: "/images/designs/velora-roots.webp", w: 1200, h: 1600 },
  { src: "/images/designs/spanish-latte-navy.webp", w: 1122, h: 1402 },
  { src: "/images/designs/wcf-festival.webp", w: 1400, h: 700 },
  { src: "/images/designs/velora-eye.webp", w: 1277, h: 1600 },
  { src: "/images/designs/espresso-milk.webp", w: 1122, h: 1402 },
  { src: "/images/designs/wcf-banner.webp", w: 1400, h: 700 },
  { src: "/images/designs/velora-pour.webp", w: 1310, h: 1600 },
  { src: "/images/designs/latte-special.webp", w: 1122, h: 1402 },
  { src: "/images/designs/velora-box.webp", w: 1310, h: 1600 },
  { src: "/images/designs/coffee-beans-navy.webp", w: 1122, h: 1402 },
  { src: "/images/designs/velora-moss.webp", w: 1310, h: 1600 },
  { src: "/images/designs/weekend-treat-navy.webp", w: 1122, h: 1402 },
  { src: "/images/designs/velora-silhouette.webp", w: 1310, h: 1600 },
  { src: "/images/designs/next-latte.webp", w: 1122, h: 1402 },
  { src: "/images/designs/velora-spread.webp", w: 1600, h: 998 },
  { src: "/images/designs/velora-label.webp", w: 1407, h: 1600 },
  { src: "/images/designs/off-lips.webp", w: 1280, h: 1600 },
];
