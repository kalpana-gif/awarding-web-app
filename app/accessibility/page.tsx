import { PreviewPage } from "@/components/page-content";
import { previewMetadata } from "@/lib/metadata";

export const metadata = previewMetadata("Accessibility", "Awards platform accessibility preview.");

export default function AccessibilityPage() { return <PreviewPage slug={["accessibility"]} />; }
