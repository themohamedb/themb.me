"use client";

import { useCallback, useEffect, useState } from "react";
import { retired as projects } from "@/content/site/projects";
import { useLocale } from "../locale";
import type { L } from "../i18n";
import { PlayShell } from "./Shell";

/**
 * Maahmaah — Somali proverbs, one card at a time.
 * `literal` is word for word; `meaning` is what people mean when they say it.
 * Worth checking with an elder before adding more.
 */
const proverbs: { so: string; literal: string; meaning: string }[] = [
  {
    so: "Aqoon la'aan waa iftiin la'aan.",
    literal: "Without knowledge is without light.",
    meaning: "Learning is what lets you see.",
  },
  {
    so: "Far keliya fool ma dhaqdo.",
    literal: "One finger can't wash a face.",
    meaning: "Nobody gets anything real done alone.",
  },
  {
    so: "Nabadi waa caano, colaadina waa ciir.",
    literal: "Peace is milk, and war is pus.",
    meaning: "Peace feeds people. Conflict only festers.",
  },
  {
    so: "Hadal haan ma buuxsho.",
    literal: "Talk doesn't fill a pail.",
    meaning: "Words are cheap. Do the work.",
  },
  {
    so: "Nin aan dhul marin dhaayo ma leh.",
    literal: "A man who hasn't travelled has no eyes.",
    meaning: "You don't really see until you've been somewhere else.",
  },
  {
    so: "Gacmo wada jir bay wax ku gooyaan.",
    literal: "Hands together are what cut things.",
    meaning: "Together is how anything gets finished.",
  },
  {
    so: "Ul iyo diirkeed.",
    literal: "A stick and its bark.",
    meaning: "Two who can't be pulled apart.",
  },
];

const c = {
  flip: { en: "Tap the card to see what it means", so: "Taabo kaarka si aad u aragto macnaha", ar: "اضغط على البطاقة لترى معناها" },
  literal: { en: "Word for word", so: "Eray eray", ar: "حرفياً" },
  meaning: { en: "What it means", so: "Macnaha", ar: "المعنى" },
  prev: { en: "Previous", so: "Hore", ar: "السابق" },
  next: { en: "Next", so: "Xiga", ar: "التالي" },
  shuffle: { en: "Shuffle", so: "Isku qas", ar: "خلط" },
  copy: { en: "Copy", so: "Koobi", ar: "نسخ" },
  copied: { en: "Copied", so: "Waa la koobiyeeyay", ar: "تم النسخ" },
} satisfies Record<string, L>;

export function MaahmaahTool() {
  const { t } = useLocale();
  const project = projects.find((p) => p.slug === "maahmaah")!;
  const [i, setI] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [copied, setCopied] = useState(false);
  const [dir, setDir] = useState<1 | -1>(1);
  const p = proverbs[i]!;

  const go = useCallback((step: 1 | -1) => {
    setDir(step);
    setFlipped(false);
    setI((x) => (x + step + proverbs.length) % proverbs.length);
  }, []);

  const shuffle = () => {
    setFlipped(false);
    setI((x) => {
      let n = x;
      while (n === x && proverbs.length > 1) n = Math.floor(Math.random() * proverbs.length);
      return n;
    });
  };

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(`${p.so}\n“${p.literal}” — ${p.meaning}`);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1600);
    } catch {
      /* ignore */
    }
  };

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") go(1);
      else if (e.key === "ArrowLeft") go(-1);
      else if (e.code === "Space") {
        e.preventDefault();
        setFlipped((f) => !f);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [go]);

  return (
    <PlayShell project={project}>
      <div className="mm">
        <button
          type="button"
          className="mm-card"
          data-flipped={flipped}
          onClick={() => setFlipped((f) => !f)}
          aria-label={flipped ? p.meaning : p.so}
        >
          <span className="mm-deal" key={i} data-dir={dir}>
          <span className="mm-inner">
            <span className="mm-face mm-front" lang="so" dir="ltr">
              <span className="mm-quote" aria-hidden>
                ❝
              </span>
              <span className="mm-text">{p.so}</span>
              <span className="mm-count tabular">
                {i + 1} / {proverbs.length}
              </span>
            </span>
            <span className="mm-face mm-back" lang="en" dir="ltr">
              <span className="mm-label">{t(c.literal)}</span>
              <span className="mm-literal">{p.literal}</span>
              <span className="mm-label">{t(c.meaning)}</span>
              <span className="mm-meaning">{p.meaning}</span>
            </span>
          </span>
          </span>
        </button>
        <p className="mm-hint">{t(c.flip)}</p>
        <div className="mm-actions">
          <button type="button" className="btn btn-icon" onClick={() => go(-1)} aria-label={t(c.prev)}>
            <span className="flip-x">←</span>
          </button>
          <button type="button" className="btn" onClick={shuffle}>
            {t(c.shuffle)}
          </button>
          <button type="button" className="btn" onClick={copy}>
            {copied ? t(c.copied) : t(c.copy)}
          </button>
          <button type="button" className="btn btn-icon" onClick={() => go(1)} aria-label={t(c.next)}>
            <span className="flip-x">→</span>
          </button>
        </div>
      </div>
    </PlayShell>
  );
}
