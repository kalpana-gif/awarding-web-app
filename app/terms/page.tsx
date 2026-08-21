import { PreviewPage } from "@/components/page-content";
import { previewMetadata } from "@/lib/metadata";

export const metadata = previewMetadata("Terms and conditions", "Awards platform terms preview.");

export default function TermsPage() { return <PreviewPage slug={["terms"]} />; }
