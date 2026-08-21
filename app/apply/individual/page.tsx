import { ApplicationForm } from "@/components/application-form";
import { previewMetadata } from "@/lib/metadata";

export const metadata = previewMetadata("Individual application", "Individual application flow preview.");

export default function IndividualApplicationPage() {
  return <ApplicationForm applicationType="individual" />;
}
