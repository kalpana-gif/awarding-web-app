import { PreviewPage } from "@/components/page-content";
import { previewMetadata } from "@/lib/metadata";

export const metadata = previewMetadata("Partners", "Awards partners preview.");

export default function PartnersPage() { return <PreviewPage slug={["partners"]} />; }
