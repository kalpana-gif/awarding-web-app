import { PreviewPage } from "@/components/page-content";
import { previewMetadata } from "@/lib/metadata";

export const metadata = previewMetadata("The event", "Awards event information preview.");

export default function EventPage() { return <PreviewPage slug={["event"]} />; }
