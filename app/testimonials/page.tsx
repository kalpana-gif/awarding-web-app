import { PreviewPage } from "@/components/page-content";
import { previewMetadata } from "@/lib/metadata";

export const metadata = previewMetadata("Testimonials", "Awards testimonials preview.");

export default function TestimonialsPage() { return <PreviewPage slug={["testimonials"]} />; }
