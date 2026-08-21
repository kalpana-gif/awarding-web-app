import { ApplicationFlowPreview } from "@/components/application-flow-preview";
import { previewMetadata } from "@/lib/metadata";

export const metadata = previewMetadata("Individual application", "Individual application flow preview.");

export default function IndividualApplicationPage() { return <ApplicationFlowPreview flow="individual" />; }
