import { PreviewPage } from "@/components/page-content";
import { previewMetadata } from "@/lib/metadata";

export const metadata = previewMetadata("Speakers", "Awards speakers preview.");

export default function SpeakersPage() { return <PreviewPage slug={["speakers"]} />; }
