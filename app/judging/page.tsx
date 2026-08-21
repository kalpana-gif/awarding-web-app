import { PreviewPage } from "@/components/page-content";
import { previewMetadata } from "@/lib/metadata";

export const metadata = previewMetadata("Judging", "Awards judging framework preview.");

export default function JudgingPage() { return <PreviewPage slug={["judging"]} />; }
