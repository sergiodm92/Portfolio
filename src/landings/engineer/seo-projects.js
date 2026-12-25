import { projects } from "@/Data/projects";
import en from "@/translate/en.json";
import { SITE_URL, PERSON_NAME } from "./seo";

/**
 * schema.org ItemList of every project.
 *
 * Why this exists: the Projects section only renders the first six cards until
 * the visitor presses "Show all projects", so the remaining twelve are not in
 * the server-rendered HTML and a crawler never sees them — which happens to
 * hide the whole fintech/DeFi body of work. Rendering all eighteen cards up
 * front would break the scroll-snap carousel's index maths (it measures
 * `track.children`), so instead the full list is published here as structured
 * data, which is the channel search engines actually prefer for this.
 *
 * Always emitted in English: this is the canonical language of the site.
 */

const description = (project) => {
  const key = project?.info?.text;
  const value = key ? en[key] : null;
  return typeof value === "string" ? value : project?.subtitle || "";
};

export const projectsJsonLd = {
  "@context": "https://schema.org",
  "@type": "ItemList",
  name: `${PERSON_NAME} — Selected work`,
  numberOfItems: projects.filter(Boolean).length,
  itemListElement: projects.filter(Boolean).map((project, index) => {
    const item = {
      "@type": "CreativeWork",
      name: project.title,
      genre: project.subtitle,
      description: description(project),
      author: { "@type": "Person", name: PERSON_NAME },
    };

    if (project.website?.link) item.url = project.website.link;
    const sameAs = [project.repository?.link, project.npm?.link].filter(Boolean);
    if (sameAs.length) item.sameAs = sameAs;
    if (project.image?.src) item.image = `${SITE_URL}${project.image.src}`;

    const tech = (project.technologies || [])
      .map((entry) => entry?.title)
      .filter(Boolean);
    if (tech.length) item.keywords = tech.join(", ");

    return { "@type": "ListItem", position: index + 1, item };
  }),
};
