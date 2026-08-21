import { PreviewPage } from "@/components/page-content";
import { previewMetadata } from "@/lib/metadata";

export const metadata = previewMetadata("Eligibility", "Awards entry guidance preview.");

export default function EligibilityPage() { return <PreviewPage slug={["eligibility"]} />; }
