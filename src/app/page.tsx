import HeroIntro from "@/components/home/HeroIntro";
import IntroStatement from "@/components/home/IntroStatement";
import ServicesFan from "@/components/home/ServicesFan";
import VisualArchive from "@/components/home/VisualArchive";
import ToolkitDrop from "@/components/home/ToolkitDrop";
import BeyondVisuals from "@/components/home/BeyondVisuals";
import FashionSwipe from "@/components/home/FashionSwipe";
import VideoFinale from "@/components/home/VideoFinale";
import Lightbox from "@/components/fx/Lightbox";

/** Homepage — section order follows the reference recording. */
export default function HomePage() {
  return (
    <>
      <HeroIntro />
      <IntroStatement />
      <ServicesFan />
      <VisualArchive />
      <ToolkitDrop />
      <BeyondVisuals />
      <FashionSwipe />
      <VideoFinale />
      <Lightbox />
    </>
  );
}
