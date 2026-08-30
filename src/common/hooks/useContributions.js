import { useEffect, useMemo, useState } from "react";
import { useTranslation } from "react-i18next";

/**
 * Fetches the GitHub contribution calendar from /api/contributions and derives
 * the localized axis labels.
 *
 * Data only — every landing renders the grid in its own visual language, so the
 * hook returns raw levels and never decides colors or markup.
 */
export const useContributions = () => {
  const { i18n } = useTranslation();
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

  // A month label belongs to the first week whose opening day starts that month.
  const monthLabels = useMemo(() => {
    if (!data?.weeks) return [];

    const formatter = new Intl.DateTimeFormat(locale, { month: "short" });
    let lastMonth = null;

    return data.weeks.map((week) => {
      const firstDay = week[0];
      if (!firstDay) return null;

      const date = new Date(`${firstDay.date}T00:00:00`);
      const month = date.getMonth();
      if (month === lastMonth) return null;

      lastMonth = month;
      return formatter.format(date);
    });
  }, [data, locale]);

  const weekdayLabels = useMemo(() => {
    const formatter = new Intl.DateTimeFormat(locale, { weekday: "short" });
    // 2024-01-07 is a Sunday, so adding the row index walks the week.
    return Array.from({ length: 7 }, (_, row) =>
      formatter.format(new Date(2024, 0, 7 + row))
    );
  }, [locale]);

  return { status, data, monthLabels, weekdayLabels, locale };
};
