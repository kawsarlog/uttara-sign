import { site, pages, services, CONTENT_UPDATED } from "@/lib/site";
import { projects } from "@/lib/projects";

export default function sitemap() {
  const lastModified = new Date(CONTENT_UPDATED);
  const entry = (path, priority, changeFrequency = "monthly") => ({
    url: `${site.url}${path === "/" ? "" : path}`,
    lastModified,
    changeFrequency,
    priority,
  });

  return [
    entry(pages.home.path, 1, "weekly"),
    entry(pages.services.path, 0.9),
    ...services.map((s) => entry(`/services/${s.slug}`, 0.9)),
    entry(pages.quote.path, 0.9),
    entry(pages.projects.path, 0.7),
    ...Object.keys(projects).map((slug) => entry(`/projects/${slug}`, 0.5)),
    entry(pages.about.path, 0.6),
    entry(pages.serviceAreas.path, 0.6),
    entry(pages.contact.path, 0.7),
    entry(pages.faq.path, 0.6),
    entry(pages.privacy.path, 0.2, "yearly"),
    entry(pages.terms.path, 0.2, "yearly"),
  ];
}
