import { PreviewPage } from "@/components/page-content";
import { previewMetadata } from "@/lib/metadata";

export const metadata = previewMetadata("Judges", "Awards judges preview.");

export default function JudgesPage() { return <PreviewPage slug={["judges"]} />; }
