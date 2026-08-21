import { PreviewPage } from "@/components/page-content";
import { previewMetadata } from "@/lib/metadata";

export const metadata = previewMetadata("Applications", "Awards application guidance preview.");

export default function ApplyPage() { return <PreviewPage slug={["apply"]} />; }
