import { useEffect } from "react";
import Head from "next/head";
import { useTranslation } from "react-i18next";
import {
  SITE_URL,
  OG_IMAGE,
  PERSON_NAME,
  getMeta,
  personJsonLd,
} from "../seo";
import { projectsJsonLd } from "../seo-projects";

/**
 * Head tags + the client-side language sync.
 *
 * `<html lang>` lives in _document.js and is rendered as "en". When the visitor
 * switches to Spanish the copy changes but the attribute would stay "en", which
 * makes a screen reader read Spanish text with English pronunciation. The effect
 * below keeps the attribute honest.
 */
export default function Seo() {
  const { i18n } = useTranslation();
  const language = i18n.language === "es" ? "es" : "en";
  const meta = getMeta(language);

  useEffect(() => {
    document.documentElement.lang = language;
  }, [language]);

  return (
    <Head>
      <title>{meta.title}</title>
      <meta name="description" content={meta.description} />
      <meta name="author" content={PERSON_NAME} />
      <link rel="canonical" href={SITE_URL} />

      {/* Open Graph — LinkedIn, WhatsApp, Slack, Facebook */}
      <meta property="og:type" content="website" />
      <meta property="og:site_name" content={PERSON_NAME} />
      <meta property="og:url" content={SITE_URL} />
      <meta property="og:title" content={meta.title} />
      <meta property="og:description" content={meta.description} />
      <meta property="og:image" content={OG_IMAGE} />
      <meta property="og:image:width" content="1200" />
      <meta property="og:image:height" content="630" />
      <meta
        property="og:image:alt"
        content={`${PERSON_NAME} — Full-Stack Software Engineer`}
      />
      <meta property="og:locale" content={meta.locale} />

      {/* Twitter / X */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={meta.title} />
      <meta name="twitter:description" content={meta.description} />
      <meta name="twitter:image" content={OG_IMAGE} />

      <meta name="robots" content="index, follow" />
      <link rel="icon" href="/logo.svg" type="image/svg+xml" />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
      />
      {/* Every project, including the twelve behind "Show all projects". */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(projectsJsonLd) }}
      />
    </Head>
  );
}
