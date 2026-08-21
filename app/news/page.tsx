import { PreviewPage } from "@/components/page-content";
import { previewMetadata } from "@/lib/metadata";

export const metadata = previewMetadata("News and insights", "Awards news preview.");

export default function NewsPage() { return <PreviewPage slug={["news"]} />; }
