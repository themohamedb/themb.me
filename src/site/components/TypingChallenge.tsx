"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { PASSAGES } from "@/content/site/passages";
import { useLocale } from "../locale";
import { fill, type L } from "../i18n";
import { renderCard } from "./typingCards";

/**
 * A typing test: race a passage, see your speed over the run, download a card of it.
 * Everything stays in this browser.
 */

const c = {
  beat: { en: "My best is {wpm} wpm. Your turn.", so: "Natiijadayda ugu fiican waa {wpm} wpm. Adigaa xiga.", ar: "أفضل رقم لي {wpm} كلمة/د. دورك." },
  start: { en: "Start typing. The clock starts on your first key.", so: "Bilow garaacidda. Saacaddu waxay bilaabataa xarafka ugu horreeya.", ar: "ابدأ الكتابة. يبدأ الوقت مع أول حرف." },
  newText: { en: "New passage", so: "Qoraal cusub", ar: "نص جديد" },
  again: { en: "Try again", so: "Mar kale", ar: "مرة أخرى" },
  accuracy: { en: "accuracy", so: "saxnaan", ar: "الدقة" },
  time: { en: "time", so: "waqti", ar: "الوقت" },
  speed: { en: "Your speed through the run", so: "Xawaarahaaga intii aad garaacaysay", ar: "سرعتك خلال المحاولة" },
  beatMe: { en: "You beat me. Fair.", so: "Waad iga adkaatay. Hambalyo.", ar: "غلبتني. بجدارة." },
  card: { en: "Download card", so: "Soo deji kaarka", ar: "تنزيل البطاقة" },
  cardHint: { en: "1080 × 1350, ready for Instagram and X.", so: "1080 × 1350, diyaar u ah Instagram iyo X.", ar: "1080 × 1350، جاهزة لإنستغرام وإكس." },
} satisfies Record<string, L>;

type Run = { wpm: number; acc: number; secs: number; chars: number; series: number[] };

/** Speed at each second, over the two seconds before it, so the curve shows where you sped up or slowed down. */
function seriesOf(marks: number[], totalMs: number) {
  const secs = Math.max(1, Math.ceil(totalMs / 1000));
  const window = 2000;
  return Array.from({ length: secs }, (_, s) => {
    const until = Math.min((s + 1) * 1000, totalMs);
    const from = Math.max(0, until - window);
    const done = marks.filter((m) => m > from && m <= until).length;
    return Math.round(done / 5 / ((until - from) / 60000));
  });
}

/** The speed-over-time chart shown on the page after a run. */
function SpeedChart({ series }: { series: number[] }) {
  const w = 600;
  const h = 120;
  const max = Math.max(...series, 20) * 1.1;
  const pts = series.map((v, i) => [series.length === 1 ? w : (i / (series.length - 1)) * w, h - (v / max) * h] as const);
  // smooth curve through the points, same as the card
  let line = pts.length ? `M${pts[0]![0].toFixed(1)},${pts[0]![1].toFixed(1)}` : "";
  for (let i = 1; i < pts.length - 1; i++) {
    const [x, y] = pts[i]!;
    const [nx, ny] = pts[i + 1]!;
    line += ` Q${x.toFixed(1)},${y.toFixed(1)} ${((x + nx) / 2).toFixed(1)},${((y + ny) / 2).toFixed(1)}`;
  }
  if (pts.length > 1) line += ` L${pts[pts.length - 1]![0].toFixed(1)},${pts[pts.length - 1]![1].toFixed(1)}`;
  const end = pts[pts.length - 1] ?? [w, h];
  return (
    <svg viewBox={`0 0 ${w} ${h}`} className="speed" preserveAspectRatio="none" aria-hidden>
      <path d={`${line} L${end[0]},${h} L0,${h} Z`} className="speed-fill" />
      <path d={line} className="speed-line" vectorEffect="non-scaling-stroke" />
      <circle cx={end[0]} cy={end[1]} r="3.5" className="speed-dot" />
    </svg>
  );
}

export function TypingChallenge({ best }: { best: number }) {
  const { t } = useLocale();
  const [pi, setPi] = useState(0);
  const [typed, setTyped] = useState("");
  const [phase, setPhase] = useState<"ready" | "racing" | "done">("ready");
  const [result, setResult] = useState<Run | null>(null);
  const [card, setCard] = useState<string | null>(null);
  const startedAt = useRef(0);
  const marks = useRef<number[]>([]); // ms at which each correct character landed
  const input = useRef<HTMLInputElement>(null);
  const passage = PASSAGES[pi] ?? PASSAGES[0]!;

  const reset = useCallback((next?: number) => {
    setPi((p) => (next ?? (p + 1 + Math.floor(Math.random() * (PASSAGES.length - 1))) % PASSAGES.length));
    setTyped("");
    setPhase("ready");
    setResult(null);
    setCard(null);
    marks.current = [];
    input.current?.focus();
  }, []);

  useEffect(() => {
    setPi(Math.floor(Math.random() * PASSAGES.length));
  }, []);

  function onType(v: string) {
    if (phase === "done") return;
    const next = v.slice(0, passage.length);
    const now = performance.now();
    if (phase === "ready" && next.length > 0) {
      setPhase("racing");
      startedAt.current = now;
    }
    // record newly typed correct characters
    for (let i = typed.length; i < next.length; i++) if (next[i] === passage[i]) marks.current.push(now - startedAt.current);
    setTyped(next);

    if (next.length === passage.length) {
      const ms = Math.max(now - startedAt.current, 500);
      let correct = 0;
      for (let i = 0; i < next.length; i++) if (next[i] === passage[i]) correct++;
      const run: Run = {
        wpm: Math.round(correct / 5 / (ms / 60000)),
        acc: Math.round((correct / next.length) * 100),
        secs: Math.round(ms / 100) / 10,
        chars: next.length,
        series: seriesOf(marks.current, ms),
      };
      setResult(run);
      setPhase("done");
      void renderCard({ ...run, passage, typed: next }).then(setCard);
    }
  }

  return (
    <div className="tc">
      <div className="typing tc-race" onClick={() => input.current?.focus()}>
        <div className="typing-head">
          <span>{fill(t(c.beat), { wpm: best })}</span>
          <button type="button" className="link-btn" onClick={(e) => (e.stopPropagation(), reset())}>
            {phase === "done" ? t(c.again) : t(c.newText)}
          </button>
        </div>
        <p id="typing-passage" className="sr-only" lang="en">
          {passage}
        </p>
        <p className="typing-line" aria-hidden dir="ltr">
          {Array.from(passage).map((ch, i) => {
            const state = i < typed.length ? (typed[i] === ch ? "ok" : "bad") : i === typed.length && phase !== "done" ? "cur" : "";
            return (
              <span key={i} className={state}>
                {ch}
              </span>
            );
          })}
        </p>
        <input
          ref={input}
          className="typing-input"
          value={typed}
          onChange={(e) => onType(e.target.value)}
          onPaste={(e) => e.preventDefault()}
          aria-label={t(c.start)}
          aria-describedby="typing-passage"
          autoComplete="off"
          autoCorrect="off"
          autoCapitalize="off"
          spellCheck={false}
          disabled={phase === "done"}
          dir="ltr"
        />
        {phase !== "done" && <p className="typing-foot">{phase === "ready" ? t(c.start) : " "}</p>}
      </div>

      {phase === "done" && result && (
        <div className="tc-result">
          <div className="tc-score">
            <span className="tc-wpm">{result.wpm}</span>
            <span className="tc-unit">wpm</span>
            <span className="tc-acc">
              {result.acc}% {t(c.accuracy)} · {result.secs}s {t(c.time)}
            </span>
          </div>
          <p className="tc-graph-label">{t(c.speed)}</p>
          <SpeedChart series={result.series} />
          {result.wpm > best && result.acc >= 95 && <p className="tc-msg tc-ok">{t(c.beatMe)}</p>}
          <div className="tc-card">
            <a className="tcard" href={card ?? undefined} download="themb-typing.png" aria-label={t(c.card)}>
              {card ? <img src={card} alt="" /> : <span className="tcard-skel" />}
            </a>
            <div className="tc-card-text">
              <a className="btn btn-solid" href={card ?? undefined} download="themb-typing.png" aria-disabled={!card}>
                {t(c.card)} ↓
              </a>
              <span className="tc-hint">{t(c.cardHint)}</span>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
