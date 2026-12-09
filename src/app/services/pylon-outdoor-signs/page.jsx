import PylonOutdoorSignsHero from "@/components/ServiceDetails/PylonOutdoorSigns/PylonOutdoorSignsHero";
import PylonOutdoorSignsOverview from "@/components/ServiceDetails/PylonOutdoorSigns/PylonOutdoorSignsOverview";
import PylonOutdoorSignsTypes from "@/components/ServiceDetails/PylonOutdoorSigns/PylonOutdoorSignsTypes";
import PylonOutdoorSignsMaterials from "@/components/ServiceDetails/PylonOutdoorSigns/PylonOutdoorSignsMaterials";
import PylonOutdoorSignsApplications from "@/components/ServiceDetails/PylonOutdoorSigns/PylonOutdoorSignsApplications";
import PylonOutdoorSignsProcess from "@/components/ServiceDetails/PylonOutdoorSigns/PylonOutdoorSignsProcess";
import PylonOutdoorSignsGallery from "@/components/ServiceDetails/PylonOutdoorSigns/PylonOutdoorSignsGallery";
import PylonOutdoorSignsFAQ from "@/components/ServiceDetails/PylonOutdoorSigns/PylonOutdoorSignsFAQ";
import PylonOutdoorSignsCTA from "@/components/ServiceDetails/PylonOutdoorSigns/PylonOutdoorSignsCTA";
import { serviceMetadata } from "@/lib/site";

export const metadata = serviceMetadata("pylon-outdoor-signs");

export default function PylonOutdoorSignsPage() {
  return (
    <>
      <PylonOutdoorSignsHero />
      <PylonOutdoorSignsOverview />
      <PylonOutdoorSignsTypes />
      <PylonOutdoorSignsMaterials />
      <PylonOutdoorSignsApplications />
      <PylonOutdoorSignsProcess />
      <PylonOutdoorSignsGallery />
      <PylonOutdoorSignsFAQ />
      <PylonOutdoorSignsCTA />
    </>
  );
}
