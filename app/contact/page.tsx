import { PreviewPage } from "@/components/page-content";
import { previewMetadata } from "@/lib/metadata";

export const metadata = previewMetadata("Contact", "Awards platform contact preview.");

export default function ContactPage() { return <PreviewPage slug={["contact"]} />; }
