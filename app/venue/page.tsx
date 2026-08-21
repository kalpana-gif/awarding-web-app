import { PreviewPage } from "@/components/page-content";
import { previewMetadata } from "@/lib/metadata";

export const metadata = previewMetadata("Venue", "Awards venue information preview.");

export default function VenuePage() { return <PreviewPage slug={["venue"]} />; }
