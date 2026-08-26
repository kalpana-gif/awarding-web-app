import { AboutPageContent } from "@/components/about-page-content";
import { AwardsPageTemplate } from "@/components/awards-page-template";
import { previewMetadata } from "@/lib/metadata";

export const metadata = previewMetadata("About", "About the awards platform preview.");

export default function AboutPage() {
  return (
    <AwardsPageTemplate title="About us" description="Discover the care, purpose and people shaping a more meaningful awards experience." allowViewportOverflow>
      <AboutPageContent />
    </AwardsPageTemplate>
  );
}
