"use client";

import { useEffect, useRef, useState } from "react";
import { useLocale } from "../locale";
import { fill, ui, type Locale } from "../i18n";

const lines: Record<Locale, string> = {
  en: "the best way to learn a thing is to ship it and watch someone use it",
  so: "waxaan jeclahay inaan dhiso waxyaabo ay dadku isticmaalaan maalin kasta",
  ar: "أفضل طريقة لتعلم شيء هي أن تصنعه وتشاهد شخصا يستخدمه",
};

export function TypingTest({ best }: { best: number }) {
  const { t, locale } = useLocale();
  const target = lines[locale];
  const [typed, setTyped] = useState("");
  const [start, setStart] = useState<number | null>(null);
  const [result, setResult] = useState<{ wpm: number; acc: number } | null>(null);
  const input = useRef<HTMLInputElement>(null);

  useEffect(() => {
    setTyped("");
    setStart(null);
    setResult(null);
  }, [locale]);

  function onChange(value: string) {
    if (result) return;
    const next = value.slice(0, target.length);
    const now = performance.now();
    if (start === null && next.length > 0) setStart(now);
    setTyped(next);
    if (next.length === target.length) {
      const minutes = (now - (start ?? now)) / 60000 || 1 / 60000;
      let correct = 0;
      for (let i = 0; i < next.length; i++) if (next[i] === target[i]) correct++;
      setResult({
        wpm: Math.round(correct / 5 / minutes),
        acc: Math.round((correct / target.length) * 100),
      });
    }
  }

  function reset() {
    setTyped("");
    setStart(null);
    setResult(null);
    input.current?.focus();
  }

  return (
    <div className="typing" onClick={() => input.current?.focus()}>
      <div className="typing-head">
        <span>{fill(t(ui.typingPrompt), { wpm: best })}</span>
        {result && (
          <button type="button" className="link-btn" onClick={reset}>
            {t(ui.typingAgain)}
          </button>
        )}
      </div>
      <p className="typing-line" aria-hidden>
        {Array.from(target).map((ch, i) => {
          const state = i < typed.length ? (typed[i] === ch ? "ok" : "bad") : i === typed.length && !result ? "cur" : "";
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
        onChange={(e) => onChange(e.target.value)}
        onPaste={(e) => e.preventDefault()}
        aria-label={t(ui.typingStart)}
        autoComplete="off"
        autoCorrect="off"
        autoCapitalize="off"
        spellCheck={false}
        dir="auto"
      />
      <p className="typing-foot" aria-live="polite">
        {result
          ? result.wpm > 250
            ? t(ui.typingBot)
            : `${fill(t(ui.typingResult), result)} ${result.wpm > best && result.acc >= 95 ? t(ui.typingWin) : ""}`
          : typed.length === 0
            ? t(ui.typingStart)
            : " "}
      </p>
    </div>
  );
}
