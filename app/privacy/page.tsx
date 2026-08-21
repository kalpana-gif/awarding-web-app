import { PreviewPage } from "@/components/page-content";
import { previewMetadata } from "@/lib/metadata";

export const metadata = previewMetadata("Privacy", "Awards platform privacy preview.");

export default function PrivacyPage() { return <PreviewPage slug={["privacy"]} />; }
