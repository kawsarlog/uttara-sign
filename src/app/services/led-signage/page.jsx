import LEDSignageHero from "@/components/ServiceDetails/LEDSignage/LEDSignageHero";
import LEDSignageOverview from "@/components/ServiceDetails/LEDSignage/LEDSignageOverview";
import LEDSignageTypes from "@/components/ServiceDetails/LEDSignage/LEDSignageTypes";
import LEDSignageMaterials from "@/components/ServiceDetails/LEDSignage/LEDSignageMaterials";
import LEDSignageApplications from "@/components/ServiceDetails/LEDSignage/LEDSignageApplications";
import LEDSignageProcess from "@/components/ServiceDetails/LEDSignage/LEDSignageProcess";
import LEDSignageGallery from "@/components/ServiceDetails/LEDSignage/LEDSignageGallery";
import LEDSignageFAQ from "@/components/ServiceDetails/LEDSignage/LEDSignageFAQ";
import LEDSignageCTA from "@/components/ServiceDetails/LEDSignage/LEDSignageCTA";
import { serviceMetadata } from "@/lib/site";

export const metadata = serviceMetadata("led-signage");

export default function LEDSignagePage() {
  return (
    <>
      <LEDSignageHero />
      <LEDSignageOverview />
      <LEDSignageTypes />
      <LEDSignageMaterials />
      <LEDSignageApplications />
      <LEDSignageProcess />
      <LEDSignageGallery />
      <LEDSignageFAQ />
      <LEDSignageCTA />
    </>
  );
}
