import { ApplicationFlowPreview } from "@/components/application-flow-preview";
import { previewMetadata } from "@/lib/metadata";

export const metadata = previewMetadata("Review application", "Application review flow preview.");

export default function ApplicationReviewPage() { return <ApplicationFlowPreview flow="review" />; }
