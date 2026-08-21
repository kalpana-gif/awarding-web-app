import { PreviewPage } from "@/components/page-content";
import { previewMetadata } from "@/lib/metadata";

export const metadata = previewMetadata("Categories", "Awards category framework preview.");

export default function CategoriesPage() { return <PreviewPage slug={["categories"]} />; }
