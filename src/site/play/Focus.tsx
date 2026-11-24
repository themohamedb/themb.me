"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { retired as projects } from "@/content/site/projects";
import { useLocale } from "../locale";
import type { L } from "../i18n";
import { PlayShell } from "./Shell";

/** Dadaal — a study timer for students. 25 on, 5 off, a long break every fourth. */

type Mode = "focus" | "short" | "long";
const MINUTES: Record<Mode, number> = { focus: 25, short: 5, long: 15 };

const c = {
  focus: { en: "Focus", so: "Diirad", ar: "تركيز" },
  short: { en: "Short break", so: "Nasasho gaaban", ar: "استراحة قصيرة" },
  long: { en: "Long break", so: "Nasasho dheer", ar: "استراحة طويلة" },
  start: { en: "Start", so: "Bilow", ar: "ابدأ" },
  pause: { en: "Pause", so: "Jooji", ar: "إيقاف" },
  reset: { en: "Reset", so: "Dib u deji", ar: "إعادة" },
  studying: { en: "What are you studying?", so: "Maxaad baranaysaa?", ar: "ماذا تدرس؟" },
  placeholder: { en: "Chemistry, chapter 4", so: "Kimistari, cutubka 4", ar: "الكيمياء، الفصل 4" },
  today: { en: "Today", so: "Maanta", ar: "اليوم" },
  sessions: { en: "sessions", so: "fadhi", ar: "جلسات" },
  minutes: { en: "minutes focused", so: "daqiiqo diirad", ar: "دقيقة تركيز" },
  keys: { en: "Space to start or pause · R to reset", so: "Space si aad u bilowdo ama u joojiso · R dib u deji", ar: "المسافة للبدء أو الإيقاف · R لإعادة الضبط" },
  done: { en: "Session done. Take a breath.", so: "Fadhigii waa dhammaaday. Neefso.", ar: "انتهت الجلسة. خذ نفساً." },
} satisfies Record<string, L>;

const STORE = "dadaal:v1";
const todayKey = () => {
  const d = new Date();
  return `${d.getFullYear()}-${d.getMonth() + 1}-${d.getDate()}`;
};

function chime() {
  try {
    const ctx = new AudioContext();
    [0, 0.18, 0.36].forEach((t, i) => {
      const o = ctx.createOscillator();
      const g = ctx.createGain();
      o.frequency.value = [660, 880, 990][i]!;
      o.type = "sine";
      g.gain.setValueAtTime(0.0001, ctx.currentTime + t);
      g.gain.exponentialRampToValueAtTime(0.18, ctx.currentTime + t + 0.02);
      g.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + t + 0.6);
      o.connect(g).connect(ctx.destination);
      o.start(ctx.currentTime + t);
      o.stop(ctx.currentTime + t + 0.65);
    });
  } catch {
    /* no audio, no problem */
  }
}

export function FocusTool() {
  const { t } = useLocale();
  const project = projects.find((p) => p.slug === "focus")!;
  const [mode, setMode] = useState<Mode>("focus");
  const [left, setLeft] = useState(MINUTES.focus * 60);
  const [running, setRunning] = useState(false);
  const [subject, setSubject] = useState("");
  const [stats, setStats] = useState({ day: "", sessions: 0, minutes: 0 });
  const [flash, setFlash] = useState(false);
  const endAt = useRef<number | null>(null);

  const total = MINUTES[mode] * 60;

  // Load today's count.
  useEffect(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(STORE) ?? "null") as typeof stats & { subject?: string } | null;
      if (saved?.subject) setSubject(saved.subject);
      setStats(saved && saved.day === todayKey() ? saved : { day: todayKey(), sessions: 0, minutes: 0 });
    } catch {
      setStats({ day: todayKey(), sessions: 0, minutes: 0 });
    }
  }, []);

  useEffect(() => {
    if (!stats.day) return;
    try {
      localStorage.setItem(STORE, JSON.stringify({ ...stats, subject }));
    } catch {
      /* ignore */
    }
  }, [stats, subject]);

  const switchTo = useCallback((m: Mode) => {
    setMode(m);
    setRunning(false);
    endAt.current = null;
    setLeft(MINUTES[m] * 60);
  }, []);

  const finish = useCallback(() => {
    setRunning(false);
    endAt.current = null;
    chime();
    setFlash(true);
    window.setTimeout(() => setFlash(false), 2600);
    if (mode === "focus") {
      const next = { day: todayKey(), sessions: stats.sessions + 1, minutes: stats.minutes + MINUTES.focus };
      setStats(next);
      switchTo(next.sessions % 4 === 0 ? "long" : "short");
    } else {
      switchTo("focus");
    }
  }, [mode, stats, switchTo]);

  // Tick against a deadline, so a sleeping tab doesn't drift.
  useEffect(() => {
    if (!running) return;
    if (endAt.current === null) endAt.current = Date.now() + left * 1000;
    const id = window.setInterval(() => {
      const remaining = Math.max(0, Math.round((endAt.current! - Date.now()) / 1000));
      setLeft(remaining);
      if (remaining === 0) finish();
    }, 250);
    return () => window.clearInterval(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [running, finish]);

  const toggle = useCallback(() => {
    setRunning((r) => {
      if (r) endAt.current = null; // pausing: keep `left`, forget the deadline
      return !r;
    });
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.target as HTMLElement)?.closest("input, textarea")) return;
      if (e.code === "Space") {
        e.preventDefault();
        toggle();
      } else if (e.key === "r") switchTo(mode);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [toggle, switchTo, mode]);

  const mm = String(Math.floor(left / 60)).padStart(2, "0");
  const ss = String(left % 60).padStart(2, "0");

  // Show the countdown in the tab title while running.
  useEffect(() => {
    const base = "Dadaal · Mohamed Bashir";
    document.title = running ? `${mm}:${ss} · ${t(c[mode])}` : base;
    return () => {
      document.title = base;
    };
  }, [running, mm, ss, mode, t]);

  const R = 118;
  const C = 2 * Math.PI * R;
  const progress = 1 - left / total;

  return (
    <PlayShell project={project}>
      <div className="focus" data-mode={mode} data-running={running}>
        <div className="seg" role="radiogroup" aria-label="Mode">
          {(["focus", "short", "long"] as const).map((m) => (
            <button key={m} type="button" role="radio" aria-checked={mode === m} onClick={() => switchTo(m)}>
              {t(c[m])}
            </button>
          ))}
        </div>

        <div className="ring" data-flash={flash}>
          <svg viewBox="0 0 260 260" aria-hidden>
            <circle cx="130" cy="130" r={R} className="ring-track" />
            <circle
              cx="130"
              cy="130"
              r={R}
              className="ring-fill"
              strokeDasharray={C}
              strokeDashoffset={C * (1 - progress)}
              transform="rotate(-90 130 130)"
            />
            {Array.from({ length: 60 }, (_, i) => (
              <line
                key={i}
                x1="130"
                y1={i % 5 === 0 ? 22 : 25}
                x2="130"
                y2="29"
                className="ring-tick"
                transform={`rotate(${i * 6} 130 130)`}
              />
            ))}
          </svg>
          <div className="ring-center">
            <span className="ring-time" role="timer" aria-live="off">
              {mm}:{ss}
            </span>
            <span className="ring-mode">{flash ? t(c.done) : t(c[mode])}</span>
          </div>
        </div>

        <div className="focus-actions">
          <button type="button" className="btn btn-solid focus-go" onClick={toggle}>
            {running ? t(c.pause) : t(c.start)}
          </button>
          <button type="button" className="btn" onClick={() => switchTo(mode)}>
            {t(c.reset)}
          </button>
        </div>

        <label className="field focus-subject">
          <span>{t(c.studying)}</span>
          <input value={subject} placeholder={t(c.placeholder)} onChange={(e) => setSubject(e.target.value)} dir="auto" />
        </label>

        <div className="focus-today">
          <span className="focus-today-label">{t(c.today)}</span>
          <span className="focus-dots" aria-hidden>
            {Array.from({ length: Math.max(4, stats.sessions) }, (_, i) => (
              <span key={i} data-on={i < stats.sessions} />
            ))}
          </span>
          <span className="tabular">
            {stats.sessions} {t(c.sessions)} · {stats.minutes} {t(c.minutes)}
          </span>
        </div>
        <p className="focus-keys">{t(c.keys)}</p>
      </div>
    </PlayShell>
  );
}
