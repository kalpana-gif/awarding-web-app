import { PreviewPage } from "@/components/page-content";
import { previewMetadata } from "@/lib/metadata";

export const metadata = previewMetadata("Page not found", "The requested preview page is unavailable.");

export default function NotFound() {
  return <PreviewPage slug={["not-found"]} />;
}
