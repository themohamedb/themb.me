"use client";

import { useState } from "react";
import { retired as projects } from "@/content/site/projects";
import { useLocale } from "../locale";
import type { L } from "../i18n";
import { PlayShell } from "./Shell";

/** Qaybi — split the bill. */

const c = {
  bill: { en: "Bill", so: "Biilka", ar: "الفاتورة" },
  tip: { en: "Tip", so: "Bakhshiish", ar: "البقشيش" },
  people: { en: "People", so: "Dadka", ar: "الأشخاص" },
  round: { en: "Round up each share", so: "Kor u soo koob qayb kasta", ar: "قرّب كل حصة للأعلى" },
  each: { en: "each", so: "qof kasta", ar: "لكل شخص" },
  total: { en: "Total with tip", so: "Wadarta oo bakhshiish leh", ar: "المجموع مع البقشيش" },
  extra: { en: "left over after rounding", so: "ka hadhay koobidda", ar: "المتبقي بعد التقريب" },
  fewer: { en: "One fewer", so: "Mid ka yar", ar: "شخص أقل" },
  more: { en: "One more", so: "Mid ka badan", ar: "شخص أكثر" },
} satisfies Record<string, L>;

const currencies = {
  USD: { sign: "$", step: 1, digits: 2 },
  SOS: { sign: "Sh ", step: 1000, digits: 0 },
} as const;
type Cur = keyof typeof currencies;

const fmt = (n: number, cur: Cur) =>
  currencies[cur].sign +
  new Intl.NumberFormat("en-US", {
    minimumFractionDigits: currencies[cur].digits,
    maximumFractionDigits: currencies[cur].digits,
  }).format(n);

export function SplitTool() {
  const { t } = useLocale();
  const project = projects.find((p) => p.slug === "split")!;
  const [cur, setCur] = useState<Cur>("USD");
  const [bill, setBill] = useState("64");
  const [tip, setTip] = useState(10);
  const [people, setPeople] = useState(4);
  const [round, setRound] = useState(true);

  const amount = Number(bill) || 0;
  const total = amount * (1 + tip / 100);
  const raw = total / people;
  const step = currencies[cur].step;
  const each = round ? Math.ceil(raw / step) * step : raw;
  const extra = each * people - total;

  return (
    <PlayShell project={project}>
      <div className="split">
        <div className="seg" role="radiogroup" aria-label="Currency">
          {(Object.keys(currencies) as Cur[]).map((k) => (
            <button key={k} type="button" role="radio" aria-checked={cur === k} onClick={() => setCur(k)}>
              {k === "USD" ? "$ USD" : "Sh SOS"}
            </button>
          ))}
        </div>

        <label className="field">
          <span>{t(c.bill)}</span>
          <span className="money-input">
            <span aria-hidden>{currencies[cur].sign.trim()}</span>
            <input
              type="number"
              inputMode="decimal"
              min={0}
              step="any"
              value={bill}
              onChange={(e) => setBill(e.target.value)}
              aria-label={t(c.bill)}
            />
          </span>
        </label>

        <div className="field">
          <span>{t(c.tip)}</span>
          <div className="chips">
            {[0, 5, 10, 15, 20].map((v) => (
              <button key={v} type="button" className="chip" aria-pressed={tip === v} onClick={() => setTip(v)}>
                {v}%
              </button>
            ))}
          </div>
        </div>

        <div className="field">
          <span>{t(c.people)}</span>
          <div className="stepper">
            <button type="button" onClick={() => setPeople((p) => Math.max(1, p - 1))} aria-label={t(c.fewer)}>
              −
            </button>
            <span className="stepper-n tabular" aria-live="polite">
              {people}
            </span>
            <button type="button" onClick={() => setPeople((p) => Math.min(50, p + 1))} aria-label={t(c.more)}>
              +
            </button>
            <span className="people" aria-hidden>
              {Array.from({ length: Math.min(people, 12) }, (_, i) => (
                <span key={i} style={{ "--i": i } as React.CSSProperties} />
              ))}
              {people > 12 && <em>+{people - 12}</em>}
            </span>
          </div>
        </div>

        <label className="toggle">
          <input type="checkbox" checked={round} onChange={(e) => setRound(e.target.checked)} />
          <span className="toggle-ui" aria-hidden />
          {t(c.round)}
        </label>

        <div className="split-result">
          <span className="split-each tabular" key={`${each}-${cur}`}>
            {fmt(each, cur)}
          </span>
          <span className="split-each-label">{t(c.each)}</span>
          <span className="split-sub tabular">
            {t(c.total)}: {fmt(total, cur)}
            {round && extra > 0.004 && (
              <>
                {" "}
                · {fmt(extra, cur)} {t(c.extra)}
              </>
            )}
          </span>
        </div>
      </div>
    </PlayShell>
  );
}
