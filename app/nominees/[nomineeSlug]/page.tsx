import { notFound } from "next/navigation";

type PageProps = { params: Promise<{ nomineeSlug: string }> };

export default async function NomineeDetailPage({ params }: PageProps) {
  await params;
  // Nominee profiles are unavailable until publication consent and public copy are approved.
  notFound();
}
