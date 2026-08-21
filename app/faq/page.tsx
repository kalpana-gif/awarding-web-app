import { PreviewPage } from "@/components/page-content";
import { previewMetadata } from "@/lib/metadata";

export const metadata = previewMetadata("Frequently asked questions", "Awards platform FAQ preview.");

export default function FaqPage() { return <PreviewPage slug={["faq"]} />; }
