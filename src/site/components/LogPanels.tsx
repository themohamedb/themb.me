"use client";

import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { cefr, languages, typing, type Language, type LogEntry } from "@/content/site/log";
import { Calendar, JourneyStats, journeyStats } from "./Journey";
import { codeDays, components, designDays, features } from "@/content/site/practice";
import { Specimen } from "./Specimens";
import { CraftSection } from "./Craft";
import { Watching } from "./Watching";
import { useLocale } from "../locale";
import { pick, type L } from "../i18n";
import { formatDate } from "../format";
import { TypingChallenge } from "./TypingChallenge";
import { ProjectTiles, playCopy } from "../play/Shell";
import Link from "next/link";

const s = {
  best: { en: "Personal best", so: "Natiijada ugu fiican", ar: "أفضل رقم" },
  tests: { en: "Tests taken", so: "Tijaabooyinka", ar: "اختبارات" },
  accuracy: { en: "Accuracy", so: "Saxnaan", ar: "الدقة" },
  overTime: { en: "Speed over time", so: "Horumarka xawaaraha", ar: "السرعة عبر الوقت" },
  certificate: { en: "Certificate", so: "Shahaado", ar: "شهادة" },
  issued: { en: "Issued", so: "La bixiyay", ar: "صدرت" },
  verify: { en: "Verify", so: "Xaqiiji", ar: "تحقق" },
  open: { en: "Open", so: "Fur", ar: "افتح" },
  close: { en: "Close", so: "Xir", ar: "إغلاق" },
  done: { en: "Done", so: "Dhammaaday", ar: "مكتمل" },
  inProgress: { en: "In progress", so: "Socda", ar: "قيد التقدم" },
} satisfies Record<string, L>;

/* ——— lightbox ——— */

function Lightbox({ onClose, children }: { onClose: () => void; children: React.ReactNode }) {
  const { t } = useLocale();
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [onClose]);
  return createPortal(
    <div className="lightbox" role="dialog" aria-modal="true" onClick={onClose}>
      <div className="lightbox-body" onClick={(e) => e.stopPropagation()}>
        {children}
      </div>
      <button type="button" className="lightbox-close" onClick={onClose}>
        {t(s.close)} <kbd>esc</kbd>
      </button>
    </div>,
    document.body,
  );
}

/* ——— typing: the journey ——— */

const DAY = 864e5;
const toTime = (iso: string) => Date.parse(`${iso}T00:00:00Z`);

/** Everything the journey views need, worked out once from [date, wpm] pairs. */
function journeyOf(days: [string, number][]) {
  const first = days[0]!;
  const last = days[days.length - 1]!;
  const span = Math.round((toTime(last[0]) - toTime(first[0])) / DAY) + 1;
  let longest = 0;
  let run = 0;
  let prev = -Infinity;
  for (const [d] of days) {
    const t = toTime(d);
    run = t - prev === DAY ? run + 1 : 1;
    longest = Math.max(longest, run);
    prev = t;
  }
  const milestones = [60, 70, 80, 90]
    .map((goal) => {
      const hit = days.find(([, w]) => w >= goal);
      return hit ? { goal, date: hit[0], day: Math.round((toTime(hit[0]) - toTime(first[0])) / DAY) + 1 } : null;
    })
    .filter((m): m is { goal: number; date: string; day: number } => m !== null);
  return { first, last, span, practised: days.length, longest, current: run, startWpm: first[1], milestones };
}

const j = {
  days: { en: "days", so: "maalmood", ar: "يوماً" },
  since: { en: "since the first test", so: "tan iyo imtixaankii koowaad", ar: "منذ أول اختبار" },
  practised: { en: "days practised", so: "maalmood oo tababar ah", ar: "يوم تدريب" },
  streak: { en: "longest streak", so: "maalmaha isku xiga ee ugu badan", ar: "أطول سلسلة" },
  from: { en: "from", so: "laga bilaabo", ar: "من" },
  calendar: { en: "Every day I practised", so: "Maalin kasta oo aan tababartay", ar: "كل يوم تدرّبت فيه" },
  less: { en: "slower", so: "gaabis", ar: "أبطأ" },
  more: { en: "faster", so: "dhakhso", ar: "أسرع" },
  milestones: { en: "Milestones", so: "Heerarka la gaadhay", ar: "محطات" },
  day: { en: "day", so: "maalinta", ar: "اليوم" },
  now: { en: "Your turn", so: "Adigaa xiga", ar: "دورك" },
} satisfies Record<string, L>;

/** The whole journey as a line: every practice day, milestones marked. */
function JourneyChart({ days, big }: { days: [string, number][]; big?: boolean }) {
  const w = 600;
  const h = big ? 180 : 120;
  const pad = 6;
  const t0 = toTime(days[0]![0]);
  const t1 = toTime(days[days.length - 1]![0]);
  const lo = 50;
  const hi = 96;
  const x = (d: string) => pad + ((toTime(d) - t0) / (t1 - t0 || 1)) * (w - pad * 2);
  const y = (v: number) => h - pad - ((v - lo) / (hi - lo)) * (h - pad * 2);
  const pts = days.map(([d, v]) => [x(d), y(v)] as const);
  const line = pts.map(([px, py], i) => `${i ? "L" : "M"}${px.toFixed(1)},${py.toFixed(1)}`).join(" ");
  const { milestones } = journeyOf(days);
  const end = pts[pts.length - 1]!;
  return (
    <svg viewBox={`0 0 ${w} ${h}`} className="journey-chart" preserveAspectRatio="none" aria-hidden>
      <defs>
        <linearGradient id={big ? "jfill-big" : "jfill"} x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor="#e2b714" stopOpacity="0.28" />
          <stop offset="1" stopColor="#e2b714" stopOpacity="0" />
        </linearGradient>
      </defs>
      {[60, 70, 80, 90].map((g) => (
        <line key={g} x1={pad} x2={w - pad} y1={y(g)} y2={y(g)} className="journey-grid" />
      ))}
      <path d={`${line} L${end[0]},${h} L${pts[0]![0]},${h} Z`} fill={`url(#${big ? "jfill-big" : "jfill"})`} />
      <path d={line} className="journey-line" vectorEffect="non-scaling-stroke" />
      {milestones.map((m) => (
        <circle key={m.goal} cx={x(m.date)} cy={y(m.goal)} r="3.5" className="journey-milestone" vectorEffect="non-scaling-stroke" />
      ))}
      <circle cx={end[0]} cy={end[1]} r="4.5" className="journey-now" />
    </svg>
  );
}

function ScoreCard({ big }: { big?: boolean }) {
  const { t } = useLocale();
  const s = journeyOf(typing.days);
  return (
    <div className={`score ${big ? "score-big" : ""}`}>
      <div className="score-head">
        <div className="score-block">
          <span className="score-k">wpm</span>
          <span className="score-wpm">{typing.best}</span>
        </div>
        <div className="score-block">
          <span className="score-k">acc</span>
          <span className="score-acc">{typing.accuracy}%</span>
        </div>
        <div className="score-block score-from">
          <span className="score-k">{t(j.from)}</span>
          <span className="score-start">{s.startWpm}</span>
        </div>
      </div>
      <JourneyChart days={typing.days} big={big} />
      <div className="score-foot">
        <span>
          <b>{s.span}</b> {t(j.days)} {t(j.since)}
        </span>
        <span>
          <b>{s.practised}</b> {t(j.practised)}
        </span>
        <span>
          <b>{s.longest}</b> {t(j.streak)}
        </span>
      </div>
      <div className="score-mode">{typing.mode}</div>
    </div>
  );
}

/** One square per day, Monday at the top, like a contribution graph. */
function PracticeCalendar() {
  const { t, locale } = useLocale();
  const scroller = useRef<HTMLDivElement>(null);
  const byDay = new Map(typing.days);
  const start = toTime(typing.days[0]![0]);
  const end = toTime(typing.days[typing.days.length - 1]![0]);
  const offset = (new Date(start).getUTCDay() + 6) % 7; // Monday = 0
  const cells: ({ date: string; wpm?: number } | null)[] = Array.from({ length: offset }, () => null);
  for (let tm = start; tm <= end; tm += DAY) {
    const date = new Date(tm).toISOString().slice(0, 10);
    cells.push({ date, wpm: byDay.get(date) });
  }
  const level = (w?: number) => (w === undefined ? 0 : w < 65 ? 1 : w < 75 ? 2 : w < 85 ? 3 : 4);

  useEffect(() => {
    const el = scroller.current;
    if (el) el.scrollLeft = el.scrollWidth; // start at today on small screens
  }, []);

  return (
    <div className="cal">
      <div className="cal-head">
        <span>{t(j.calendar)}</span>
        <span className="cal-legend" aria-hidden>
          {t(j.less)}
          {[0, 1, 2, 3, 4].map((l) => (
            <i key={l} data-l={l} />
          ))}
          {t(j.more)}
        </span>
      </div>
      <div className="cal-scroll" ref={scroller} dir="ltr">
        <div className="cal-months" style={{ "--weeks": Math.ceil(cells.length / 7) } as React.CSSProperties} aria-hidden>
          {cells.map((c, i) =>
            c && c.date.endsWith("-01") ? (
              <span key={c.date} style={{ gridColumn: Math.floor(i / 7) + 1 }}>
                {formatDate(c.date, locale, { month: "short" })}
              </span>
            ) : null,
          )}
        </div>
        <div className="cal-grid">
          {cells.map((c, i) =>
            c ? (
              <span
                key={c.date}
                data-l={level(c.wpm)}
                style={{ "--d": `${Math.min(i * 4, 900)}ms` } as React.CSSProperties}
                title={`${formatDate(c.date, locale, { day: "numeric", month: "short" })}${c.wpm ? ` · ${c.wpm} wpm` : ""}`}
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

function Milestones() {
  const { t, locale } = useLocale();
  const { milestones } = journeyOf(typing.days);
  return (
    <div className="miles">
      <p className="miles-title">{t(j.milestones)}</p>
      <ol className="miles-row">
        {milestones.map((m) => (
          <li key={m.goal} className="mile">
            <span className="mile-dot" aria-hidden />
            <span className="mile-goal">{m.goal}</span>
            <span className="mile-date">{formatDate(m.date, locale, { day: "numeric", month: "short" })}</span>
            <span className="mile-day">
              {t(j.day)} {m.day}
            </span>
          </li>
        ))}
        <li className="mile mile-next">
          <span className="mile-dot" aria-hidden />
          <span className="mile-goal">100</span>
          <span className="mile-date">…</span>
        </li>
      </ol>
    </div>
  );
}

function TypingPanel() {
  const { t } = useLocale();
  const [open, setOpen] = useState(false);
  return (
    <div className="panel">
      <button type="button" className="score-btn" onClick={() => setOpen(true)} aria-label={t(s.open)}>
        {typing.image ? <img src={typing.image} alt="" className="proof-img" /> : <ScoreCard />}
      </button>
      <PracticeCalendar />
      <Milestones />
      <TypingChallenge best={typing.best} />
      {open && (
        <Lightbox onClose={() => setOpen(false)}>
          {typing.image ? <img src={typing.image} alt="Typing test result" className="proof-img" /> : <ScoreCard big />}
        </Lightbox>
      )}
    </div>
  );
}

/* ——— languages ——— */

const lang = {
  native: { en: "Native", so: "Af hooyo", ar: "لغتي الأم" },
  mastering: { en: "Mastering", so: "Horumarinaya", ar: "أتقنها" },
  learning: { en: "Learning now", so: "Hadda ayaan baranayaa", ar: "أتعلمها الآن" },
  days: { en: "days practised", so: "maalmood tababar", ar: "يوم تدريب" },
  minutes: { en: "minutes", so: "daqiiqo", ar: "دقيقة" },
  streak: { en: "longest streak", so: "maalmaha isku xiga ee ugu badan", ar: "أطول سلسلة" },
  calendar: { en: "Every day I studied Arabic", so: "Maalin kasta oo aan bartay Carabi", ar: "كل يوم درست فيه العربية" },
} satisfies Record<string, L>;

function LevelMeter({ level }: { level: Language["level"] }) {
  const reached = level === "native" ? cefr.length : cefr.indexOf(level) + 1;
  return (
    <div className="meter" aria-label={level === "native" ? "Native" : `CEFR ${level}`}>
      {cefr.map((l, i) => (
        <span key={l} className="meter-step" data-on={i < reached} data-current={i === reached - 1 && level !== "native"}>
          <i style={{ "--d": `${i * 70}ms` } as React.CSSProperties} />
          <b>{l}</b>
        </span>
      ))}
    </div>
  );
}

function LanguagePanel() {
  const { t } = useLocale();
  return (
    <div className="panel langs-panel">
      {languages.map((l) => {
        const stats = l.days ? journeyStats(l.days) : null;
        return (
          <article key={l.english} className="lang-card" data-status={l.status}>
            <header className="lang-card-head">
              <div>
                <p className="lang-card-name" lang={l.english === "Arabic" ? "ar" : undefined}>
                  {l.name}
                </p>
                {l.name !== l.english && <p className="lang-card-en">{l.english}</p>}
              </div>
              <span className="lang-badge">{t(lang[l.status])}</span>
            </header>
            <LevelMeter level={l.level} />
            <p className="lang-card-note">{t(l.note)}</p>
            {l.focus && (
              <ul className="lang-focus" dir="ltr" lang="en">
                {l.focus.map((f) => (
                  <li key={f.label} data-done={f.done}>
                    <span aria-hidden>{f.done ? "✓" : "○"}</span>
                    {f.label}
                  </li>
                ))}
              </ul>
            )}
            {stats && l.days && (
              <>
                <div className="lang-stats">
                  <span>
                    <b>{stats.practised}</b> {t(lang.days)}
                  </span>
                  <span>
                    <b>{stats.total.toLocaleString("en-US")}</b> {t(lang.minutes)}
                  </span>
                  <span>
                    <b>{stats.longest}</b> {t(lang.streak)}
                  </span>
                </div>
                <div style={{ "--jc": "#2f9e8f" } as React.CSSProperties}>
                  <Calendar days={l.days} levels={[18, 26, 36]} unit="min" title={lang.calendar} />
                </div>
              </>
            )}
          </article>
        );
      })}
    </div>
  );
}

/* ——— certificates ——— */

function hueOf(text: string) {
  let h = 0;
  for (const ch of text) h = (h * 31 + ch.charCodeAt(0)) % 360;
  return h;
}

function Certificate({ e, big }: { e: LogEntry; big?: boolean }) {
  const { t, locale } = useLocale();
  if (e.image) return <img src={e.image} alt={pick(e.title, "en")} className="proof-img" />;
  return (
    <span className={`cert ${big ? "cert-big" : ""}`} style={{ "--h": hueOf(e.issuer ?? pick(e.title, "en")) } as React.CSSProperties} lang="en" dir="ltr">
      <span className="cert-inner">
        <span className="cert-top">
          <span className="cert-issuer">{e.issuer}</span>
          <span className="cert-seal">{(e.issuer ?? "✓").slice(0, 1)}</span>
        </span>
        <span className="cert-kicker">Certificate of completion</span>
        <span className="cert-title">{pick(e.title, "en")}</span>
        <span className="cert-foot">
          <span>
            {t(s.issued)} {formatDate(e.date, locale, { month: "short", year: "numeric" })}
          </span>
          {e.meta && <span>{pick(e.meta, "en")}</span>}
        </span>
      </span>
    </span>
  );
}

function CertificatesPanel({ items }: { items: LogEntry[] }) {
  const { t } = useLocale();
  const [open, setOpen] = useState<LogEntry | null>(null);
  return (
    <div className="panel">
      <ul className="certs">
        {items.map((e) => (
          <li key={pick(e.title, "en")}>
            <button type="button" className="cert-btn" onClick={() => setOpen(e)} aria-label={`${t(s.open)}: ${pick(e.title, "en")}`}>
              <Certificate e={e} />
            </button>
          </li>
        ))}
      </ul>
      {open && (
        <Lightbox onClose={() => setOpen(null)}>
          <Certificate e={open} big />
          {open.credential && (
            <a className="btn btn-solid lightbox-action" href={open.credential} target="_blank" rel="noreferrer">
              {t(s.verify)} ↗
            </a>
          )}
        </Lightbox>
      )}
    </div>
  );
}

/* ——— courses ——— */

function CoursesPanel({ items }: { items: LogEntry[] }) {
  const { t } = useLocale();
  return (
    <ul className="panel courses">
      {items.map((e) => {
        const [done, total] = e.progress ?? [1, 1];
        const pct = Math.round((done / total) * 100);
        return (
          <li key={pick(e.title, "en")} className="course">
            <div className="course-head">
              <span className="course-title" dir="auto">
                {pick(e.title, "en")}
              </span>
              <span className="course-status" data-done={done >= total}>
                {done >= total ? t(s.done) : t(s.inProgress)}
              </span>
            </div>
            <div className="course-sub">
              <span>{e.issuer}</span>
              <span className="tabular">
                {done}/{total}
              </span>
            </div>
            <div className="bar" aria-label={`${pct}%`}>
              <span style={{ width: `${pct}%` }} />
            </div>
          </li>
        );
      })}
    </ul>
  );
}

/* ——— design practice ——— */

const dz = {
  designing: { en: "designing", so: "naqshad", ar: "في التصميم" },
  hours: { en: "hours in Figma", so: "saacadood gudaha Figma", ar: "ساعة في Figma" },
  calendar: { en: "Every day I designed", so: "Maalin kasta oo aan naqshadeeyay", ar: "كل يوم صممت فيه" },
  built: { en: "Components I built", so: "Qaybaha aan dhisay", ar: "مكونات صنعتها" },
  live: { en: "These are live. Try them.", so: "Kuwani way shaqeeyaan. Tijaabi.", ar: "هذه تعمل فعلاً. جرّبها." },
  variants: { en: "variants", so: "noocyo", ar: "متغيرات" },
  coding: { en: "coding", so: "koodh", ar: "في البرمجة" },
  commits: { en: "commits", so: "commits", ar: "commit" },
  codeCalendar: { en: "Every day I shipped code", so: "Maalin kasta oo aan koodh qoray", ar: "كل يوم كتبت فيه كوداً" },
  shipped: { en: "Features I shipped", so: "Astaamaha aan soo saaray", ar: "ميزات أطلقتها" },
  challenges: { en: "Challenges", so: "Tartamo", ar: "تحديات" },
} satisfies Record<string, L>;

function DesignPanel() {
  const { t, locale } = useLocale();
  return (
    <div className="panel" style={{ "--jc": "#a259ff" } as React.CSSProperties}>
      <p className="sub-title">Craft Notes</p>
      <CraftSection limit={4} />
      <JourneyStats days={designDays} verb={dz.designing} unit={dz.hours} />
      <Calendar days={designDays} levels={[3, 5, 7]} unit="h" title={dz.calendar} />
      <div className="specs-head">
        <p>{t(dz.built)}</p>
        <span>{t(dz.live)}</span>
      </div>
      <ul className="specs">
        {components.map((c, i) => (
          <li key={c.name} className="spec" style={{ "--i": i } as React.CSSProperties}>
            <div className="spec-stage">
              {c.image ? <img src={c.image} alt={c.name} className="proof-img" /> : <Specimen kind={c.specimen} />}
            </div>
            <div className="spec-meta">
              <div className="spec-top">
                <span className="spec-name">{c.name}</span>
                {c.figma && (
                  <a href={c.figma} target="_blank" rel="noreferrer" className="spec-figma" aria-label={`${c.name} in Figma`}>
                    Figma ↗
                  </a>
                )}
              </div>
              <p className="spec-note" dir="auto">
                {c.note}
              </p>
              <p className="spec-facts">
                {formatDate(c.made, locale, { day: "numeric", month: "short" })} · {c.variants} {t(dz.variants)}
              </p>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}

/* ——— code: days, features shipped, challenges ——— */

function CodePanel({ items }: { items: LogEntry[] }) {
  const { t, locale } = useLocale();
  const challenges = items.filter((e) => e.progress);
  return (
    <div className="panel" style={{ "--jc": "#30a46c" } as React.CSSProperties}>
      <JourneyStats days={codeDays} verb={dz.coding} unit={dz.commits} />
      <Calendar days={codeDays} levels={[4, 7, 11]} unit="commits" title={dz.codeCalendar} />

      <p className="sub-title">{t(dz.shipped)}</p>
      <ol className="feats">
        {features.map((f) => {
          const inner = (
            <>
              <div className="feat-top">
                <span className="feat-title" dir="auto">
                  {f.title}
                </span>
                <time className="feat-date" dateTime={f.date}>
                  {formatDate(f.date, locale, { month: "short", year: "numeric" })}
                </time>
              </div>
              <p className="feat-note" dir="auto">
                {f.note}
              </p>
              <div className="feat-foot">
                <span className="feat-project">{f.project}</span>
                {f.stack.map((x) => (
                  <span key={x} className="feat-tag">
                    {x}
                  </span>
                ))}
                <span className="feat-commits">
                  {f.commits} {t(dz.commits)}
                </span>
              </div>
            </>
          );
          return (
            <li key={f.title}>
              {f.href ? (
                <a href={f.href} className="feat feat-link">
                  {inner}
                </a>
              ) : (
                <div className="feat">{inner}</div>
              )}
            </li>
          );
        })}
      </ol>

      {challenges.length > 0 && (
        <>
          <p className="sub-title">{t(dz.challenges)}</p>
          <ul className="streaks">
            {challenges.map((e) => {
              const [done, total] = e.progress ?? [0, 1];
              return (
                <li key={pick(e.title, "en")} className="streak">
                  <div className="course-head">
                    <span className="course-title" dir="auto">
                      {pick(e.title, "en")}
                    </span>
                    <span className="tabular course-sub">
                      {done}/{total}
                    </span>
                  </div>
                  <div className="streak-grid" aria-hidden>
                    {Array.from({ length: total }, (_, i) => (
                      <span key={i} data-on={i < done} style={{ "--d": `${i * 8}ms` } as React.CSSProperties} />
                    ))}
                  </div>
                </li>
              );
            })}
          </ul>
        </>
      )}
    </div>
  );
}

/* ——— side projects: the real, working tools ——— */

function FunPanel() {
  const { t } = useLocale();
  return (
    <div className="panel">
      <ProjectTiles compact />
      <Link href="/play" className="play-all">
        {t(playCopy.all)} →
      </Link>
    </div>
  );
}

export function LogPanel({ kind, items }: { kind: string; items: LogEntry[] }) {
  switch (kind) {
    case "typing":
      return <TypingPanel />;
    case "language":
      return <LanguagePanel />;
    case "watching":
      return (
        <div className="panel">
          <Watching />
        </div>
      );
    case "design":
      return <DesignPanel />;
    case "certificate":
      return <CertificatesPanel items={items} />;
    case "course":
      return <CoursesPanel items={items} />;
    case "code":
      return <CodePanel items={items} />;
    case "fun":
      return <FunPanel />;
    default:
      return null;
  }
}

/** Kinds whose panel already shows every entry, so the plain list below is hidden. */
export const panelReplacesList = new Set(["certificate", "course", "language", "design", "code", "watching"]);
