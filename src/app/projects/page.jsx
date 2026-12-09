import ProjectsHero from "@/components/Projects/ProjectsHero";
import FeaturedProject from "@/components/Projects/FeaturedProject";
import ProjectGallery from "@/components/Projects/ProjectGallery";
import ProjectStats from "@/components/Projects/ProjectStats";
import ProjectsCTA from "@/components/Projects/ProjectsCTA";
import { pageMetadata, pages } from "@/lib/site";

export const metadata = pageMetadata(pages.projects);

export default function ProjectsPage() {
  return (
    <>
      <ProjectsHero />
      <FeaturedProject />
      <ProjectGallery activeCategory="all" />
      <ProjectStats />
      <ProjectsCTA />
    </>
  );
}
