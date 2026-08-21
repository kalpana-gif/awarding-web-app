import { PreviewPage } from "@/components/page-content";
import { previewMetadata } from "@/lib/metadata";

export const metadata = previewMetadata("Nominees", "Awards nominee directory preview.");

export default function NomineesPage() { return <PreviewPage slug={["nominees"]} />; }
