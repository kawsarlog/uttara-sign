import ServiceAreasHero from "@/components/ServiceAreas/ServiceAreasHero";
import ServiceAreasCoverage from "@/components/ServiceAreas/ServiceAreasCoverage";
import ServiceAreasBenefits from "@/components/ServiceAreas/ServiceAreasBenefits";
import ServiceAreasCTA from "@/components/ServiceAreas/ServiceAreasCTA";
import { pageMetadata, pages } from "@/lib/site";

export const metadata = pageMetadata(pages.serviceAreas);

export default function ServiceAreasPage() {
  return (
    <>
      <ServiceAreasHero />
      <ServiceAreasCoverage />
      <ServiceAreasBenefits />
      <ServiceAreasCTA />
    </>
  );
}
