import { ApplicationFlowPreview } from "@/components/application-flow-preview";
import { previewMetadata } from "@/lib/metadata";

export const metadata = previewMetadata("Corporate application", "Corporate application flow preview.");

export default function CorporateApplicationPage() { return <ApplicationFlowPreview flow="corporate" />; }
