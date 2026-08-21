import { ApplicationFlowPreview } from "@/components/application-flow-preview";
import { previewMetadata } from "@/lib/metadata";

export const metadata = previewMetadata("Application status", "Application status flow preview.");

export default function ApplicationStatusPage() { return <ApplicationFlowPreview flow="status" />; }
