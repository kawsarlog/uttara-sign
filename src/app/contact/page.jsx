import ContactHero from "@/components/Contact/ContactHero";
import ContactInformation from "@/components/Contact/ContactInformation";
import ContactForm from "@/components/Contact/ContactForm";
import ContactLocation from "@/components/Contact/ContactLocation";
import ContactCTA from "@/components/Contact/ContactCTA";
import { pageMetadata, pages } from "@/lib/site";

export const metadata = pageMetadata(pages.contact);

export default function ContactPage() {
  return (
    <>
      <ContactHero />
      <ContactInformation />
      <ContactForm />
      <ContactLocation />
      <ContactCTA />
    </>
  );
}
