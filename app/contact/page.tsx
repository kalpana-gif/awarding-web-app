import { AwardsPageTemplate } from "@/components/awards-page-template";
import { ContactForm } from "@/components/contact-form";
import { previewMetadata } from "@/lib/metadata";

export const metadata = previewMetadata("Contact", "Awards platform contact preview.");

export default function ContactPage() {
  return (
    <AwardsPageTemplate title="Contact us" description="Whatever you need, our team is ready to help make your Global Laurel Awards experience effortless.">
      <ContactForm />
    </AwardsPageTemplate>
  );
}
