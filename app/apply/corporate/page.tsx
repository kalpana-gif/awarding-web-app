import { ApplicationForm } from "@/components/application-form";
import { previewMetadata } from "@/lib/metadata";

export const metadata = previewMetadata("Corporate application", "Corporate application flow preview.");

export default function CorporateApplicationPage() {
  return <ApplicationForm applicationType="corporate" />;
}
