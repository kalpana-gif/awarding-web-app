import { ApplicationFlowPreview } from "@/components/application-flow-preview";
import { previewMetadata } from "@/lib/metadata";

export const metadata = previewMetadata("Payment not completed", "Application payment cancelled flow preview.");

export default function PaymentCancelledPage() { return <ApplicationFlowPreview flow="cancelled" />; }
