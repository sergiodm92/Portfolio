import Image from "next/image";
import { useTranslation } from "react-i18next";
import { experienceData } from "@/Data/experience";
import { formatDuration, formatTotalExperience } from "../utils/duration";
import { Section, SectionHeading } from "../components/primitives";

export default function Experience() {
  const { t } = useTranslation();
  const now = new Date();

  return (
    <Section id="experience">
      <SectionHeading
        index="03"
        label={t("Engineer.experience.label")}
        title={t("Engineer.experience.title")}
        meta={
          <span className="inline-flex items-center gap-2 rounded-full border border-emerald-400/30 bg-emerald-400/10 px-3 py-1 font-jmono text-xs text-emerald-400">
            {t("Engineer.experience.total")}: {formatTotalExperience(t)}
          </span>
        }
      />

      <ol className="divide-y divide-[#1d2733] rounded-lg border border-[#1d2733] bg-[#0e141b]">
        {experienceData.map((exp, index) => (
          <li
            key={exp.id}
            data-animate="fade-up"
            data-delay={String(Math.min(index, 5))}
            className="grid gap-4 p-6 transition-colors hover:bg-[#121a23] md:grid-cols-[200px_1fr]"
          >
            <div className="font-jmono text-xs leading-6 text-[#5c6873]">
              <p>
                {exp.period.replace(/now$/, t("Engineer.experience.present"))}
              </p>
              {exp.startDate && (
                <p className="text-emerald-400">
                  {formatDuration(exp.startDate, exp.endDate ?? now, t)}
                </p>
              )}
            </div>

            <div>
              <div className="flex items-center gap-3">
                <Image
                  src={exp.logo.src}
                  alt={exp.logo.alt}
                  width={32}
                  height={32}
                  className="h-8 w-8 rounded border border-[#1d2733] bg-[#121a23] object-contain p-0.5"
                />
                <h3 className="font-archivo font-semibold text-[#e6edf3]">
                  {exp.company}
                </h3>
                {exp.badgeKey && (
                  <span className="rounded border border-emerald-400/30 px-1.5 py-0.5 font-jmono text-[10px] uppercase tracking-widest text-emerald-400">
                    {t(exp.badgeKey)}
                  </span>
                )}
              </div>
              <p className="mt-1 font-jmono text-sm text-emerald-400">
                {exp.role}
              </p>
              <p className="mt-2 text-sm leading-relaxed text-[#8b98a5]">
                {t(exp.descriptionKey)}
              </p>
            </div>
          </li>
        ))}
      </ol>
    </Section>
  );
}
