import ServicesHero from "@/components/Services/ServicesHero";
import ServiceCategories from "@/components/Services/ServiceCategories";
import FeaturedServices from "@/components/Services/FeaturedServices";
import OurCapabilities from "@/components/Services/OurCapabilities";
import ServiceProcess from "@/components/Services/ServiceProcess";
import ServicesCTA from "@/components/Services/ServicesCTA";
import { pageMetadata, pages } from "@/lib/site";

export const metadata = pageMetadata(pages.services);

export default function ServicesPage() {
  return (
    <>
      <ServicesHero />
      <ServiceCategories />
      <FeaturedServices />
      <OurCapabilities />
      <ServiceProcess />
      <ServicesCTA />
    </>
  );
}
