import { PreviewPage } from "@/components/page-content";
import { previewMetadata } from "@/lib/metadata";

export const metadata = previewMetadata("About", "About the awards platform preview.");

export default function AboutPage() { return <PreviewPage slug={["about"]} />; }
