import AboutHero from "@/components/About/AboutHero";
import OurStory from "@/components/About/OurStory";
import MissionVision from "@/components/About/MissionVision";
import WhyChooseUs from "@/components/About/WhyChooseUs";
import AboutCTA from "@/components/About/AboutCTA";
import { pageMetadata, pages } from "@/lib/site";

export const metadata = pageMetadata(pages.about);

export default function AboutPage() {
  return (
    <>
      <AboutHero />
      <OurStory />
      <MissionVision />
      <WhyChooseUs />
      <AboutCTA />
    </>
  );
}
