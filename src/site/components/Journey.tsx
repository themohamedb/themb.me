"use client";

import { useEffect, useRef } from "react";
import { useLocale } from "../locale";
import type { L } from "../i18n";
import { formatDate } from "../format";

/** A practice journey: one [date, amount] pair per day you did the thing. */
export type Days = [string, number][];

const DAY = 864e5;
const toTime = (iso: string) => Date.parse(`${iso}T00:00:00Z`);

export function journeyStats(days: Days) {
  if (!days.length) return { span: 0, practised: 0, longest: 0, total: 0 };
  const first = toTime(days[0]![0]);
  const last = toTime(days[days.length - 1]![0]);
  let longest = 0;
  let run = 0;
  let prev = -Infinity;
  let total = 0;
  for (const [d, v] of days) {
    const t = toTime(d);
    run = t - prev === DAY ? run + 1 : 1;
    longest = Math.max(longest, run);
    prev = t;
    total += v;
  }
  return { span: Math.round((last - first) / DAY) + 1, practised: days.length, longest, total };
}

const c = {
  practised: { en: "days", so: "maalmood", ar: "يوماً" },
  since: { en: "since day one", so: "tan iyo maalintii koowaad", ar: "منذ اليوم الأول" },
  streak: { en: "longest streak", so: "maalmaha isku xiga ee ugu badan", ar: "أطول سلسلة" },
  less: { en: "less", so: "yar", ar: "أقل" },
  more: { en: "more", so: "badan", ar: "أكثر" },
} satisfies Record<string, L>;

/** The numbers row above a calendar. `unit` names the total, e.g. "hours" or "commits". */
export function JourneyStats({ days, verb, unit }: { days: Days; verb: L; unit: L }) {
  const { t } = useLocale();
  const s = journeyStats(days);
  return (
    <div className="jstats">
      <div className="jstat jstat-main">
        <span className="jstat-n">{s.practised}</span>
        <span className="jstat-l">
          {t(c.practised)} {t(verb)}
        </span>
      </div>
      <div className="jstat">
        <span className="jstat-n">{s.span}</span>
        <span className="jstat-l">{t(c.since)}</span>
      </div>
      <div className="jstat">
        <span className="jstat-n">{s.total.toLocaleString("en-US")}</span>
        <span className="jstat-l">{t(unit)}</span>
      </div>
      <div className="jstat">
        <span className="jstat-n">{s.longest}</span>
        <span className="jstat-l">{t(c.streak)}</span>
      </div>
    </div>
  );
}

/**
 * One square per day, Monday on top, month labels above — a contribution graph.
 * `levels` are the three thresholds between the four shades. Colour comes from --jc.
 */
export function Calendar({ days, levels, unit, title }: { days: Days; levels: [number, number, number]; unit: string; title: L }) {
  const { t, locale } = useLocale();
  const scroller = useRef<HTMLDivElement>(null);
  const byDay = new Map(days);
  const start = toTime(days[0]![0]);
  const end = toTime(days[days.length - 1]![0]);
  const offset = (new Date(start).getUTCDay() + 6) % 7;
  const cells: ({ date: string; v?: number } | null)[] = Array.from({ length: offset }, () => null);
  for (let tm = start; tm <= end; tm += DAY) {
    const date = new Date(tm).toISOString().slice(0, 10);
    cells.push({ date, v: byDay.get(date) });
  }
  const level = (v?: number) => (v === undefined ? 0 : v < levels[0] ? 1 : v < levels[1] ? 2 : v < levels[2] ? 3 : 4);

  useEffect(() => {
    const el = scroller.current;
    if (el) el.scrollLeft = el.scrollWidth; // start at the most recent week
  }, []);

  return (
    <div className="cal">
      <div className="cal-head">
        <span>{t(title)}</span>
        <span className="cal-legend" aria-hidden>
          {t(c.less)}
          {[0, 1, 2, 3, 4].map((l) => (
            <i key={l} data-l={l} />
          ))}
          {t(c.more)}
        </span>
      </div>
      <div className="cal-scroll" ref={scroller} dir="ltr">
        <div className="cal-months" style={{ "--weeks": Math.ceil(cells.length / 7) } as React.CSSProperties} aria-hidden>
          {cells.map((cell, i) =>
            cell && cell.date.endsWith("-01") ? (
              <span key={cell.date} style={{ gridColumn: Math.floor(i / 7) + 1 }}>
                {formatDate(cell.date, locale, { month: "short" })}
              </span>
            ) : null,
          )}
        </div>
        <div className="cal-grid">
          {cells.map((cell, i) =>
            cell ? (
              <span
                key={cell.date}
                data-l={level(cell.v)}
                style={{ "--d": `${Math.min(i * 4, 900)}ms` } as React.CSSProperties}
                title={`${formatDate(cell.date, locale, { day: "numeric", month: "short" })}${cell.v ? ` · ${cell.v} ${unit}` : ""}`}
              />
            ) : (
              <span key={`pad-${i}`} data-l="pad" />
            ),
          )}
        </div>
      </div>
    </div>
  );
}
