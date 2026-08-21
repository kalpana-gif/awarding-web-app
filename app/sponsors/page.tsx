import { PreviewPage } from "@/components/page-content";
import { previewMetadata } from "@/lib/metadata";

export const metadata = previewMetadata("Sponsors", "Awards sponsors preview.");

export default function SponsorsPage() { return <PreviewPage slug={["sponsors"]} />; }
