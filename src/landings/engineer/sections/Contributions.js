import { useTranslation } from "react-i18next";
import { useContributions } from "@/common/hooks/useContributions";
import { Section, SectionHeading, Card } from "../components/primitives";

// Tailwind cannot see runtime-built class names, so every level is a literal.
const LEVEL_CLASSES = [
  "bg-[#121a23]",
  "bg-emerald-400/25",
  "bg-emerald-400/45",
  "bg-emerald-400/70",
  "bg-emerald-400",
];

const WEEKDAY_LABEL_ROWS = [1, 3, 5];

export default function Contributions() {
  const { t } = useTranslation();
  const { status, data, monthLabels, weekdayLabels } = useContributions();

  return (
    <Section id="contributions">
      <SectionHeading
        index="05"
        label={t("Engineer.contributions.label")}
        title={t("Engineer.contributions.title")}
        subtitle={t("Engineer.contributions.subtitle")}
      />

      <div data-animate="fade-up">
        <Card className="p-6">
          {status === "loading" && (
            <p className="py-10 text-center font-jmono text-sm text-[#5c6873]">
              {t("Engineer.contributions.loading")}
            </p>
          )}

          {status === "error" && (
            <p className="py-10 text-center font-jmono text-sm text-[#5c6873]">
              {t("Engineer.contributions.error")}
            </p>
          )}

          {status === "ready" && data && (
            <>
              <p className="mb-6 font-jmono text-sm text-[#8b98a5]">
                <span className="text-emerald-400">{data.total}</span>{" "}
                {t("Engineer.contributions.total")}
              </p>

              <div className="overflow-x-auto">
                <div className="inline-block min-w-full">
                  <div className="mb-1 flex gap-[3px] pl-9">
                    {monthLabels.map((label, index) => (
                      <span
                        key={`month-${index}`}
                        className="w-[11px] whitespace-nowrap font-jmono text-[10px] text-[#5c6873]"
                      >
                        {label}
                      </span>
                    ))}
                  </div>

                  <div className="flex gap-[3px]">
                    <div className="flex w-9 shrink-0 flex-col gap-[3px]">
                      {weekdayLabels.map((label, row) => (
                        <span
                          key={`weekday-${row}`}
                          className="h-[11px] font-jmono text-[10px] leading-[11px] text-[#5c6873]"
                        >
                          {WEEKDAY_LABEL_ROWS.includes(row) ? label : ""}
                        </span>
                      ))}
                    </div>

                    {data.weeks.map((week, weekIndex) => (
                      <div
                        key={`week-${weekIndex}`}
                        className="flex flex-col gap-[3px]"
                      >
                        {week.map((day) => (
                          <span
                            key={day.date}
                            title={`${day.count} · ${day.date}`}
                            className={`h-[11px] w-[11px] rounded-[2px] ${
                              LEVEL_CLASSES[day.level]
                            }`}
                          />
                        ))}
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="mt-5 flex items-center justify-end gap-2 font-jmono text-[10px] text-[#5c6873]">
                <span>{t("Engineer.contributions.less")}</span>
                {LEVEL_CLASSES.map((className, level) => (
                  <span
                    key={`legend-${level}`}
                    className={`h-[11px] w-[11px] rounded-[2px] ${className}`}
                  />
                ))}
                <span>{t("Engineer.contributions.more")}</span>
              </div>
            </>
          )}
        </Card>
      </div>
    </Section>
  );
}
