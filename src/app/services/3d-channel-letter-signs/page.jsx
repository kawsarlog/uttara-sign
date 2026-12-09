import ChannelLetterHero from "@/components/ServiceDetails/ChannelLetter/ChannelLetterHero";
import ChannelLetterOverview from "@/components/ServiceDetails/ChannelLetter/ChannelLetterOverview";
import ChannelLetterTypes from "@/components/ServiceDetails/ChannelLetter/ChannelLetterTypes";
import ChannelLetterMaterials from "@/components/ServiceDetails/ChannelLetter/ChannelLetterMaterials";
import ChannelLetterApplications from "@/components/ServiceDetails/ChannelLetter/ChannelLetterApplications";
import ChannelLetterProcess from "@/components/ServiceDetails/ChannelLetter/ChannelLetterProcess";
import ChannelLetterGallery from "@/components/ServiceDetails/ChannelLetter/ChannelLetterGallery";
import ChannelLetterFAQ from "@/components/ServiceDetails/ChannelLetter/ChannelLetterFAQ";
import ChannelLetterCTA from "@/components/ServiceDetails/ChannelLetter/ChannelLetterCTA";
import { serviceMetadata } from "@/lib/site";

export const metadata = serviceMetadata("3d-channel-letter-signs");

export default function ChannelLetterPage() {
  return (
    <>
      <ChannelLetterHero />
      <ChannelLetterOverview />
      <ChannelLetterTypes />
      <ChannelLetterMaterials />
      <ChannelLetterApplications />
      <ChannelLetterProcess />
      <ChannelLetterGallery />
      <ChannelLetterFAQ />
      <ChannelLetterCTA />
    </>
  );
}
