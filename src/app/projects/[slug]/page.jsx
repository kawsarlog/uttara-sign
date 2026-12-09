
import { Suspense } from "react";
import { notFound } from "next/navigation";
import { pageMetadata } from "@/lib/site";
import { projects } from "@/lib/projects";

import ProjectDetailsHero from "@/components/ProjectDetails/ProjectDetailsHero";
import ProjectOverview from "@/components/ProjectDetails/ProjectOverview";
import ProjectGallery from "@/components/ProjectDetails/ProjectGallery";
import ProjectSpecifications from "@/components/ProjectDetails/ProjectSpecifications";
import RelatedProjects from "@/components/ProjectDetails/RelatedProjects";
import ProjectDetailsCTA from "@/components/ProjectDetails/ProjectDetailsCTA";

export function generateStaticParams() {
  return Object.keys(projects).map((slug) => ({ slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const project = projects[slug];
  if (!project) return { title: "Project not found", robots: { index: false } };

  return pageMetadata({
    path: `/projects/${slug}`,
    title: `${project.title} (${project.category})`,
    description: `${project.description} Illustrative signage example by Uttara Sign, Dhaka.`,
  });
}

function ProjectDetailsContent({ slug }) {
  const project = projects[slug];

  if (!project) {
    notFound();
  }

  return (
    <>
      <ProjectDetailsHero project={project} />
      <ProjectOverview project={project} />
      <ProjectGallery project={project} />
      <ProjectSpecifications project={project} />
      <RelatedProjects currentSlug={slug} />
      <ProjectDetailsCTA />
    </>
  );
}

export default function ProjectDetailsPage({ params }) {
  return (
    <Suspense fallback={<div className="min-h-screen" />}>
      <ProjectSlugResolver params={params} />
    </Suspense>
  );
}

async function ProjectSlugResolver({ params }) {
  const { slug } = await params;

  return <ProjectDetailsContent slug={slug} />;
}
