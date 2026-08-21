import { PreviewPage } from "@/components/page-content";
import { previewMetadata } from "@/lib/metadata";

export const metadata = previewMetadata("Feedback and appeals", "Awards platform feedback preview.");

export default function FeedbackPage() { return <PreviewPage slug={["feedback"]} />; }
