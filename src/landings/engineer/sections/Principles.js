import { useTranslation } from "react-i18next";
import { Code, Layers, TrendingUp, Shield } from "react-feather";
import { Section, SectionHeading, Card } from "../components/primitives";
import { CardCarousel } from "../components/Carousel";

const PRINCIPLES = [
  {
    index: "001",
    Icon: Code,
    titleKey: "Engineer.principles.cleanCode.title",
    descKey: "Engineer.principles.cleanCode.desc",
  },
  {
    index: "002",
    Icon: Layers,
    titleKey: "Engineer.principles.architecture.title",
    descKey: "Engineer.principles.architecture.desc",
  },
  {
    index: "003",
    Icon: TrendingUp,
    titleKey: "Engineer.principles.scalability.title",
    descKey: "Engineer.principles.scalability.desc",
  },
  {
    index: "004",
    Icon: Shield,
    titleKey: "Engineer.principles.security.title",
    descKey: "Engineer.principles.security.desc",
  },
];

export default function Principles() {
  const { t } = useTranslation();

  return (
    <Section id="principles">
      <SectionHeading
        index="01"
        label={t("Engineer.principles.label")}
        title={t("Engineer.principles.title")}
        subtitle={t("Engineer.principles.subtitle")}
      />

      <CardCarousel
        gridClassName="md:grid-cols-2 lg:grid-cols-4"
        label={t("Engineer.principles.title")}
        labels={{ goTo: t("Engineer.carousel.goTo") }}
      >
        {PRINCIPLES.map(({ index, Icon, titleKey, descKey }, i) => (
          <div
            key={index}
            data-animate="fade-up"
            data-delay={String(i)}
            className="h-full"
          >
            <Card as="article" className="p-6 flex flex-col gap-4 h-full">
              <div className="flex items-center justify-between">
                <span
                  className="h-10 w-10 rounded-md border border-[#1d2733] bg-[#121a23] flex items-center justify-center text-emerald-400"
                  aria-hidden="true"
                >
                  <Icon size={18} />
                </span>
                <span className="font-jmono text-xs text-[#5c6873]">
                  {index}
                </span>
              </div>
              <h3 className="font-archivo font-semibold text-lg text-[#e6edf3]">
                {t(titleKey)}
              </h3>
              <p className="text-sm leading-relaxed text-[#8b98a5]">
                {t(descKey)}
              </p>
            </Card>
          </div>
        ))}
      </CardCarousel>
    </Section>
  );
}
