import { PreviewPage } from "@/components/page-content";
import { previewMetadata } from "@/lib/metadata";

export const metadata = previewMetadata("Cookies", "Awards platform cookie policy preview.");

export default function CookiesPage() { return <PreviewPage slug={["cookies"]} />; }
