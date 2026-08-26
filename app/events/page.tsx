import { PreviewPage } from "@/components/page-content";
import { previewMetadata } from "@/lib/metadata";

export const metadata = previewMetadata("Events", "Awards events and ceremony information.");

export default function EventsPage() { return <PreviewPage slug={["events"]} />; }
