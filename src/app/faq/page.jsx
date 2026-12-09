import FAQHero from "@/components/FAQ/FAQHero";
import FAQCategories from "@/components/FAQ/FAQCategories";
import FAQAccordion from "@/components/FAQ/FAQAccordion";
import FAQCTA from "@/components/FAQ/FAQCTA";
import { pageMetadata, pages } from "@/lib/site";

export const metadata = pageMetadata(pages.faq);

export default function FAQPage() {
  return (
    <>
      <FAQHero />
      <FAQCategories />
      <FAQAccordion />
      <FAQCTA />
    </>
  );
}
