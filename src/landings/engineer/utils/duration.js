import { careerStartDate } from "@/Data/experience";

/**
 * Locale-aware duration formatting for the engineer landing.
 * Mirrors the month math in @/Data/experience but renders through i18n
 * (Engineer.duration.* keys) so Spanish users don't see English strings.
 */
export const formatDuration = (startDate, endDate, t) => {
  let months = (endDate.getFullYear() - startDate.getFullYear()) * 12;
  months -= startDate.getMonth();
  months += endDate.getMonth();
  if (endDate.getDate() < startDate.getDate()) {
    months--;
  }

  const monthsLabel = (n) =>
    t(n === 1 ? "Engineer.duration.month" : "Engineer.duration.months", {
      count: n,
    });
  const yearsLabel = (n) =>
    t(n === 1 ? "Engineer.duration.year" : "Engineer.duration.years", {
      count: n,
    });

  if (months < 12) return monthsLabel(months);

  const years = Math.floor(months / 12);
  const rest = months % 12;
  if (rest === 0) return yearsLabel(years);
  return `${yearsLabel(years)}${t("Engineer.duration.connector")}${monthsLabel(rest)}`;
};

export const formatTotalExperience = (t) =>
  formatDuration(careerStartDate, new Date(), t);
