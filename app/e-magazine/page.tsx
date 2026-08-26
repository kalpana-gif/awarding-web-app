import { PreviewPage } from "@/components/page-content";
import { previewMetadata } from "@/lib/metadata";

export const metadata = previewMetadata("E-magazine", "Global Synergy Awards editorial stories and updates.");

export default function EMagazinePage() { return <PreviewPage slug={["e-magazine"]} />; }
