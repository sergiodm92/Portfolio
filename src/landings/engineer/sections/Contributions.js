import { memo, useCallback, useEffect, useMemo, useState } from "react";
import { useTranslation } from "react-i18next";
import i18n from "@/translate/i18n";
import { useContributions } from "@/common/hooks/useContributions";
import { Section, SectionHeading, Card } from "../components/primitives";

// Tailwind cannot see runtime-built class names, so every level is a literal.
const LEVEL_CLASSES = [
  "bg-[#121a23]",
  "bg-emerald-400/25",
  "bg-emerald-400/50",
  "bg-emerald-400/75",
  "bg-emerald-400",
];

const WEEKDAY_LABEL_ROWS = [1, 3, 5];

// Half the tooltip's widest realistic width, used to keep it on screen at the
// two ends of the calendar.
const TOOLTIP_INSET = 130;

/**
 * `new Date("2026-05-12")` is parsed as UTC midnight, which formats as the
 * *previous* day for every viewer west of Greenwich. Pinning the time makes the
 * date local and the label correct.
 */
const asLocalDate = (iso) => new Date(`${iso}T00:00:00`);

/**
 * The calendar is ~365 cells. Hover state lives in the parent, so without this
 * memo every pointer move across the grid would re-render all of them; with it,
 * only the tooltip re-renders.
 */
const CalendarGrid = memo(function CalendarGrid({
  weeks,
  monthLabels,
  weekdayLabels,
  labelFor,
  onShow,
  onHide,
}) {
  return (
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

        <div
          className="flex gap-[3px]"
          // Delegated: one listener for the whole calendar instead of ~730.
          // `pointerover` bubbles from the cells; `pointerleave` does not fire
          // between siblings, so moving cell to cell never flickers the tooltip
          // off and on.
          onPointerOver={onShow}
          onPointerLeave={onHide}
        >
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

          {weeks.map((week, weekIndex) => (
            <div key={`week-${weekIndex}`} className="flex flex-col gap-[3px]">
              {week.map((day) => (
                <span
                  key={day.date}
                  data-date={day.date}
                  data-count={day.count}
                  // `role="img"` with a label makes the cell announceable
                  // without adding 365 stops to the tab order.
                  role="img"
                  aria-label={labelFor(day)}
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
  );
});

export default function Contributions() {
  const { t } = useTranslation();
  const { status, data, monthLabels, weekdayLabels } = useContributions();
  const [hovered, setHovered] = useState(null);

  const language = i18n.language;

  // Building an Intl formatter is the expensive part, so it is built once per
  // language rather than once per cell.
  const dateFormatter = useMemo(
    () =>
      new Intl.DateTimeFormat(language, {
        weekday: "long",
        day: "numeric",
        month: "long",
        year: "numeric",
      }),
    [language]
  );

  const countLabel = useCallback(
    (count) =>
      count === 0
        ? t("Engineer.contributions.dayNone")
        : t("Engineer.contributions.dayCount", { count }),
    [t]
  );

  const labelFor = useCallback(
    (day) =>
      `${countLabel(day.count)} — ${dateFormatter.format(asLocalDate(day.date))}`,
    [countLabel, dateFormatter]
  );

  const handleShow = useCallback((event) => {
    const cell = event.target.closest?.("[data-date]");
    if (!cell) return;

    const rect = cell.getBoundingClientRect();
    setHovered({
      date: cell.dataset.date,
      count: Number(cell.dataset.count),
      // Clamped so the first and last weeks of the year do not push the tooltip
      // off the edge of the viewport.
      x: Math.min(
        Math.max(rect.left + rect.width / 2, TOOLTIP_INSET),
        window.innerWidth - TOOLTIP_INSET
      ),
      y: rect.top,
    });
  }, []);

  const handleHide = useCallback(() => setHovered(null), []);

  useEffect(() => {
    if (!hovered) return undefined;

    // The tooltip is positioned in viewport coordinates, so any scroll makes
    // them stale. Capture phase because scroll events from the calendar's own
    // horizontal scroller do not bubble.
    const dismiss = () => setHovered(null);
    document.addEventListener("scroll", dismiss, {
      passive: true,
      capture: true,
    });
    return () =>
      document.removeEventListener("scroll", dismiss, { capture: true });
  }, [hovered]);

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

              <CalendarGrid
                weeks={data.weeks}
                monthLabels={monthLabels}
                weekdayLabels={weekdayLabels}
                labelFor={labelFor}
                onShow={handleShow}
                onHide={handleHide}
              />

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

      {hovered && (
        <div
          role="tooltip"

          className="pointer-events-none fixed z-50 -translate-x-1/2 -translate-y-full whitespace-nowrap rounded-md border border-[#1d2733] bg-[#0e141b] px-2.5 py-1.5 font-jmono text-[11px] leading-tight text-[#e6edf3] shadow-lg shadow-black/40"
          style={{ left: hovered.x, top: hovered.y - 8 }}
        >
          <span className="text-emerald-400">{countLabel(hovered.count)}</span>
          <br></br>
          {dateFormatter.format(asLocalDate(hovered.date))}
        </div>
      )}
    </Section>
  );
}
