import { PreviewPage } from "@/components/page-content";
import { previewMetadata } from "@/lib/metadata";

export const metadata = previewMetadata("Voting", "Awards public voting information.");

export default function VotingPage() { return <PreviewPage slug={["voting"]} />; }
