import { PreviewPage } from "@/components/page-content";
import { previewMetadata } from "@/lib/metadata";

export const metadata = previewMetadata("Agenda", "Awards agenda preview.");

export default function AgendaPage() { return <PreviewPage slug={["agenda"]} />; }
