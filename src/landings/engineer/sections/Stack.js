import { useTranslation } from "react-i18next";
import { expertiseData } from "@/Data/data";
import { Card, MonoLabel, Section, SectionHeading } from "../components/primitives";
import { CardCarousel } from "../components/Carousel";

const CATEGORY_ORDER = ["languages", "frontend", "backend", "database", "tools"];

export default function Stack() {
  const { t } = useTranslation();

  const groups = CATEGORY_ORDER.map((category) => ({
    category,
    items: expertiseData.filter((tech) => tech.category === category),
  })).filter((group) => group.items.length > 0);

  return (
    <Section id="stack">
      <SectionHeading
        index="02"
        label={t("Engineer.stack.label")}
        title={t("Engineer.stack.title")}
        subtitle={t("Engineer.stack.subtitle")}
      />

      {groups.map((group, groupIndex) => (
        <div
          key={group.category}
          data-animate="fade-up"
          data-delay={String(Math.min(groupIndex, 5))}
          className={groupIndex > 0 ? "mt-10" : ""}
        >
          <div className="flex items-baseline gap-3">
            <MonoLabel>{t(`Engineer.stack.${group.category}`)}</MonoLabel>
            <span className="font-jmono text-xs text-[#5c6873]">
              ×{String(group.items.length).padStart(2, "0")}
            </span>
          </div>

          <CardCarousel
            className="mt-4"
            as="ul"
            itemAs="li"
            controls="none"
            gridClassName="md:grid-cols-3 lg:grid-cols-4"
            gapClassName="gap-3"
            itemWidthClassName="w-[46%] sm:w-[31%]"
            label={t(`Engineer.stack.${group.category}`)}
          >
            {group.items.map((tech) => (
              <Card
                key={tech.title}
                className="flex h-full items-center gap-3 p-4"
              >
                <span
                  className="h-6 w-6 shrink-0 flex items-center justify-center text-emerald-400"
                  aria-hidden="true"
                >
                  {tech.Icon}
                </span>
                <span className="font-jmono text-sm text-[#e6edf3]">
                  {tech.title}
                </span>
              </Card>
            ))}
          </CardCarousel>
        </div>
      ))}
    </Section>
  );
}
