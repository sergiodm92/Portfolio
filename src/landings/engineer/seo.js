/**
 * SEO metadata for the engineer landing.
 *
 * The site is a single page whose language is switched client-side (i18next +
 * localStorage), so the server always renders the English metadata. That is
 * deliberate: English is the canonical version, and it is what crawlers and
 * link unfurlers (LinkedIn, WhatsApp, Slack) read. `Seo` then syncs
 * `<html lang>` and the document title once the client knows the language.
 */

export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") ||
  "https://sergiodmfullstack.vercel.app";

export const OG_IMAGE = `${SITE_URL}/og-image.png`;

export const EMAIL = "sergiodmfullstack@gmail.com";
export const GITHUB_URL = "https://github.com/sergiodm92";
export const LINKEDIN_URL = "https://www.linkedin.com/in/sergio-david-full-stack";

export const PERSON_NAME = "Sergio David Maioli";
export const JOB_TITLE = "Full-Stack Software Engineer";

export const META = {
  en: {
    title: "Sergio David — Full-Stack Software Engineer",
    description:
      "Full-stack software engineer with 4+ years building production web systems. Java/Spring Boot and Node.js/NestJS backends, React and Next.js frontends, PostgreSQL. Multi-tenant SaaS, fintech and DeFi platforms.",
    locale: "en_US",
  },
  es: {
    title: "Sergio David — Ingeniero de Software Full-Stack",
    description:
      "Ingeniero de software full-stack con más de 4 años construyendo sistemas web en producción. Backends en Java/Spring Boot y Node.js/NestJS, frontends en React y Next.js, PostgreSQL. SaaS multi-tenant, fintech y plataformas DeFi.",
    locale: "es_ES",
  },
};

export const getMeta = (language) => META[language === "es" ? "es" : "en"];

/**
 * schema.org Person. This is what lets Google show a knowledge-panel style
 * result for a name instead of a bare blue link.
 */
export const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: PERSON_NAME,
  alternateName: "Sergio David",
  url: SITE_URL,
  image: OG_IMAGE,
  email: `mailto:${EMAIL}`,
  jobTitle: JOB_TITLE,
  description: META.en.description,
  sameAs: [GITHUB_URL, LINKEDIN_URL],
  knowsAbout: [
    "TypeScript",
    "JavaScript",
    "Java",
    "Spring Boot",
    "Node.js",
    "NestJS",
    "React",
    "Next.js",
    "PostgreSQL",
    "Docker",
    "Clean Architecture",
    "Multi-Tenant SaaS",
    "REST APIs",
  ],
  worksFor: {
    "@type": "Organization",
    name: "Involve, LLC",
  },
};
