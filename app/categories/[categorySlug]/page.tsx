import { notFound } from "next/navigation";

type PageProps = { params: Promise<{ categorySlug: string }> };

export default async function CategoryDetailPage({ params }: PageProps) {
  await params;
  // Published categories will be fetched by slug from the CMS/content API.
  // No category data has been approved for the private preview.
  notFound();
}
