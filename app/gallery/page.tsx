import { PreviewPage } from "@/components/page-content";
import { previewMetadata } from "@/lib/metadata";

export const metadata = previewMetadata("Gallery", "Awards gallery preview.");

export default function GalleryPage() { return <PreviewPage slug={["gallery"]} />; }
