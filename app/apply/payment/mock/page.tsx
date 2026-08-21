import { ApplicationFlowPreview } from "@/components/application-flow-preview";
import { previewMetadata } from "@/lib/metadata";

export const metadata = previewMetadata("Test payment", "Mock-payment flow preview.");

export default function MockPaymentPage() { return <ApplicationFlowPreview flow="mock-payment" />; }
