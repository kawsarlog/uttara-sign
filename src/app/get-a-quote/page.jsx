import GetAQuoteHero from "@/components/GetAQuote/GetAQuoteHero";
import QuoteForm from "@/components/GetAQuote/QuoteForm";
import QuoteProcess from "@/components/GetAQuote/QuoteProcess";
import QuoteCTA from "@/components/GetAQuote/QuoteCTA";
import { pageMetadata, pages } from "@/lib/site";

export const metadata = pageMetadata(pages.quote);

export default function GetAQuotePage() {
  return (
    <>
      <GetAQuoteHero />
      <QuoteForm />
      <QuoteProcess />
      <QuoteCTA />
    </>
  );
}
