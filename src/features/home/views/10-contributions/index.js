import React, { useEffect, useMemo, useState } from "react";
import { useTranslation } from "react-i18next";

// Tailwind cannot see classes built at runtime, so every level is a literal.
const LEVEL_CLASSES = [
  "bg-slate-200 dark:bg-slate-800",
  "bg-amber-500/25",
  "bg-amber-500/50",
  "bg-amber-500/75",
  "bg-amber-500",
];

const WEEKDAY_LABEL_ROWS = [1, 3, 5];

export const Contributions = () => {
  const { t, i18n } = useTranslation();
  const [data, setData] = useState(null);
  const [status, setStatus] = useState("loading");

  useEffect(() => {
    let active = true;

    fetch("/api/contributions")
      .then((res) => {
        if (!res.ok) throw new Error("request failed");
        return res.json();
      })
      .then((payload) => {
        if (!active) return;
        setData(payload);
        setStatus("ready");
      })
      .catch(() => {
        if (active) setStatus("error");
      });

    return () => {
      active = false;
    };
  }, []);

  const locale = i18n.language?.startsWith("es") ? "es-ES" : "en-US";

  // A month label belongs to the first week whose Sunday opens that month.
  const monthLabels = useMemo(() => {
    if (!data?.weeks) return [];

    const formatter = new Intl.DateTimeFormat(locale, { month: "short" });
    let lastMonth = null;

    return data.weeks.map((week) => {
      const firstDay = week[0];
      if (!firstDay) return null;

      const month = new Date(`${firstDay.date}T00:00:00`).getMonth();
      if (month === lastMonth) return null;

      lastMonth = month;
      return formatter.format(new Date(`${firstDay.date}T00:00:00`));
    });
  }, [data, locale]);

  const weekdayLabels = useMemo(() => {
    const formatter = new Intl.DateTimeFormat(locale, { weekday: "short" });
    // 2024-01-07 is a Sunday, so adding the row index walks the week.
    return Array.from({ length: 7 }, (_, row) =>
      formatter.format(new Date(2024, 0, 7 + row))
    );
  }, [locale]);

  return (
    <section className="relative md:py-24 py-16" id="contributions">
      <div className="container">
        <div className="grid grid-cols-1 pb-8 text-center">
          <h3 className="mb-6 md:text-2xl text-xl md:leading-normal leading-normal font-semibold">
            {t("contributions_title")}
          </h3>
          <p className="text-slate-400 max-w-xl mx-auto text-[15px]">
            {t("contributions_description")}
          </p>
        </div>

        <div className="mx-auto max-w-3xl rounded-md border border-slate-200 dark:border-slate-800 p-5">
          {status === "loading" && (
            <p className="text-slate-400 text-sm text-center py-8">
              {t("contributions_loading")}
            </p>
          )}

          {status === "error" && (
            <p className="text-slate-400 text-sm text-center py-8">
              {t("contributions_error")}
            </p>
          )}

          {status === "ready" && data && (
            <>
              <p className="mb-4 text-sm font-semibold">
                {t("contributions_total", { total: data.total })}
              </p>

              <div className="overflow-x-auto">
                <div className="inline-block min-w-full">
                  <div className="flex gap-[3px] pl-8 mb-1">
                    {monthLabels.map((label, index) => (
                      <span
                        key={`month-${index}`}
                        className="w-[11px] text-[10px] text-slate-400 whitespace-nowrap"
                      >
                        {label}
                      </span>
                    ))}
                  </div>

                  <div className="flex gap-[3px]">
                    <div className="flex flex-col gap-[3px] w-8 shrink-0">
                      {weekdayLabels.map((label, row) => (
                        <span
                          key={`weekday-${row}`}
                          className="h-[11px] text-[10px] leading-[11px] text-slate-400"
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
                            title={`${day.count} — ${day.date}`}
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

              <div className="mt-4 flex items-center justify-end gap-2 text-[10px] text-slate-400">
                <span>{t("contributions_less")}</span>
                {LEVEL_CLASSES.map((className, level) => (
                  <span
                    key={`legend-${level}`}
                    className={`h-[11px] w-[11px] rounded-[2px] ${className}`}
                  />
                ))}
                <span>{t("contributions_more")}</span>
              </div>
            </>
          )}
        </div>
      </div>
    </section>
  );
};
