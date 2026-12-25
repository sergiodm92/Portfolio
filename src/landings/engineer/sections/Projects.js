import { useState } from "react";
import { useTranslation } from "react-i18next";
import { ExternalLink, GitHub, Package, Youtube } from "react-feather";
import { projects, getProjectImages } from "@/Data/projects";
import {
  Section,
  SectionHeading,
  Card,
  Button,
} from "../components/primitives";
import { CardCarousel, ImageCarousel } from "../components/Carousel";

const INITIAL_COUNT = 6;

const allProjects = projects.filter(Boolean);

const ProjectCard = ({ project, animate, delay }) => {
  const { t } = useTranslation();

  const animateProps = animate
    ? { "data-animate": "fade-up", "data-delay": String(delay % 3) }
    : {};

  const images = getProjectImages(project);

  return (
    <Card
      as="article"
      className="group flex h-full flex-col overflow-hidden"
      {...animateProps}
    >
      <ImageCarousel
        images={images}
        alt={project.title}
        sizes="(max-width: 768px) 100vw, 50vw"
        className="aspect-[16/9] border-b border-[#1d2733]"
        imageClassName="transition-transform duration-500 group-hover:scale-[1.03]"
        zoomable
        labels={{
          gallery: t("Engineer.carousel.gallery", { name: project.title }),
          expand: t("Engineer.carousel.expand", { name: project.title }),
          close: t("Engineer.carousel.close"),
          previous: t("Engineer.carousel.previous"),
          next: t("Engineer.carousel.next"),
          goTo: t("Engineer.carousel.goTo"),
        }}
      />

      <div className="flex flex-1 flex-col gap-3 p-6">
        <div className="flex items-baseline justify-between gap-3">
          <h3 className="font-archivo text-lg font-semibold text-[#e6edf3]">
            {project.title}
          </h3>
          <span className="font-jmono text-[11px] uppercase tracking-widest text-[#5c6873]">
            {project.subtitle}
          </span>
        </div>

        <p className="line-clamp-3 text-sm leading-relaxed text-[#8b98a5]">
          {t(project.info.text)}
        </p>

        <div className="mt-auto flex flex-wrap gap-1.5">
          {project.technologies.map((tech) => (
            <span
              key={tech.title}
              className="rounded border border-[#1d2733] px-2 py-0.5 font-jmono text-[11px] text-[#8b98a5]"
            >
              {tech.title}
            </span>
          ))}
        </div>

        {(project.website.link ||
          project.youtube.link ||
          project.repository?.link) && (
          <div className="flex items-center gap-5 pt-1">
            {project.website.link && (
              <a
                href={project.website.link}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 font-jmono text-xs text-emerald-400 hover:text-emerald-300"
              >
                <ExternalLink size={14} aria-hidden="true" />
                {t("Engineer.projects.visit")}
              </a>
            )}
            {project.repository?.link && (
              <a
                href={project.repository.link}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 font-jmono text-xs text-emerald-400 hover:text-emerald-300"
              >
                <GitHub size={14} aria-hidden="true" />
                GitHub
              </a>
            )}
            {project.npm?.link && (
              <a
                href={project.npm.link}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 font-jmono text-xs text-emerald-400 hover:text-emerald-300"
              >
                <Package size={14} aria-hidden="true" />
                npm
              </a>
            )}
            {project.youtube.link && (
              <a
                href={"https://www.youtube.com/watch?v=" + project.youtube.link}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 font-jmono text-xs text-emerald-400 hover:text-emerald-300"
              >
                <Youtube size={14} aria-hidden="true" />
                {t("Engineer.projects.video")}
              </a>
            )}
          </div>
        )}
      </div>
    </Card>
  );
};

export default function Projects() {
  const { t } = useTranslation();
  const [expanded, setExpanded] = useState(false);

  const visibleProjects = expanded
    ? allProjects
    : allProjects.slice(0, INITIAL_COUNT);
  const hasMore = allProjects.length > INITIAL_COUNT;

  return (
    <Section id="projects">
      <SectionHeading
        index="04"
        label={t("Engineer.projects.label")}
        title={t("Engineer.projects.title")}
        subtitle={t("Engineer.projects.subtitle")}
      />

      <CardCarousel
        gridClassName="md:grid-cols-2"
        gapClassName="gap-5"
        label={t("Engineer.projects.title")}
        labels={{ goTo: t("Engineer.carousel.goTo") }}
      >
        {visibleProjects.map((project, i) => (
          <ProjectCard
            key={project.title}
            project={project}
            animate={i < INITIAL_COUNT}
            delay={i}
          />
        ))}
      </CardCarousel>

      {hasMore && (
        <div className="mt-10 flex justify-center" data-animate="fade-up">
          <Button
            type="button"
            variant="ghost"
            onClick={() => setExpanded((prev) => !prev)}
            aria-expanded={expanded}
          >
            {expanded
              ? t("Engineer.projects.less")
              : t("Engineer.projects.more")}
          </Button>
        </div>
      )}
    </Section>
  );
}
