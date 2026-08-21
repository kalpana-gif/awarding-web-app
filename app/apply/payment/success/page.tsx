import { ApplicationFlowPreview } from "@/components/application-flow-preview";
import { previewMetadata } from "@/lib/metadata";

export const metadata = previewMetadata("Application received", "Application success flow preview.");

export default function PaymentSuccessPage() { return <ApplicationFlowPreview flow="success" />; }
