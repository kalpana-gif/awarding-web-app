import { notFound } from "next/navigation";

type PageProps = { params: Promise<{ articleSlug: string }> };

export default async function ArticlePage({ params }: PageProps) {
  await params;
  // Articles will be loaded by slug once original editorial content is published.
  notFound();
}
