import HeroIntro from "@/components/home/HeroIntro";
import ServicesFan from "@/components/home/ServicesFan";
import VisualArchive from "@/components/home/VisualArchive";
import ToolkitDrop from "@/components/home/ToolkitDrop";
import BeyondVisuals from "@/components/home/BeyondVisuals";
import FeaturedDesigns from "@/components/home/FeaturedDesigns";
import VideoEditing from "@/components/home/VideoEditing";
import ContactCTA from "@/components/ContactCTA";

/** Homepage — section order follows the reference layout. */
export default function HomePage() {
  return (
    <>
      <HeroIntro />
      <ServicesFan />
      <VisualArchive />
      <ToolkitDrop />
      <BeyondVisuals />
      <FeaturedDesigns />
      <VideoEditing />
      <ContactCTA />
    </>
  );
}
