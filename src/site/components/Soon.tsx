"use client";

import { useEffect, useRef, useState } from "react";
import { useLocale } from "../locale";
import type { L } from "../i18n";

const c = {
  enter: { en: "Enter the code", so: "Geli koodhka", ar: "أدخل الرمز" },
  wrong: { en: "Not quite. Try again.", so: "Ma saxna. Isku day mar kale.", ar: "ليس صحيحاً. حاول مجدداً." },
  offline: {
    en: "Couldn't check the code. Check your connection and try again.",
    so: "Koodhka lama hubin karin. Hubi internetkaaga oo isku day mar kale.",
    ar: "تعذّر التحقق من الرمز. تحقّق من اتصالك وحاول مجدداً.",
  },
  welcome: { en: "Welcome in.", so: "Soo dhawoow.", ar: "أهلاً بك." },
  cancel: { en: "Cancel", so: "Ka noqo", ar: "إلغاء" },
} satisfies Record<string, L>;

type State = "idle" | "open" | "checking" | "wrong" | "offline" | "ok";

/** The word on the page. Clicking it opens the four code boxes. */
function PreviewLock() {
  const { t } = useLocale();
  const [state, setState] = useState<State>("idle");
  const [code, setCode] = useState("");
  const input = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (state === "open" || state === "wrong" || state === "offline") input.current?.focus();
  }, [state]);

  async function check(value: string) {
    setState("checking");
    try {
      const res = await fetch("/api/preview", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ code: value }),
      });
      if (res.ok) {
        setState("ok");
        window.setTimeout(() => window.location.assign("/"), 700);
        return;
      }
      setState(res.status === 401 ? "wrong" : "offline");
    } catch {
      setState("offline");
    }
    setCode("");
  }

  function onChange(v: string) {
    const digits = v.replace(/\D/g, "").slice(0, 4);
    setCode(digits);
    if (state === "wrong" || state === "offline") setState("open");
    if (digits.length === 4) void check(digits);
  }

  if (state === "idle") {
    return (
      <button type="button" className="soon-word" onClick={() => setState("open")}>
        themohamedb
      </button>
    );
  }

  return (
    <div className="lock" data-state={state}>
      <p className="lock-label" aria-live="polite">
        {state === "wrong" ? t(c.wrong) : state === "offline" ? t(c.offline) : state === "ok" ? t(c.welcome) : t(c.enter)}
      </p>
      <label className="pin" dir="ltr" onClick={() => input.current?.focus()}>
        {[0, 1, 2, 3].map((i) => (
          <span key={i} className="pin-box" data-filled={i < code.length} data-current={i === code.length && state !== "ok"}>
            {i < code.length ? "•" : ""}
          </span>
        ))}
        <input
          ref={input}
          className="pin-input"
          value={code}
          onChange={(e) => onChange(e.target.value)}
          inputMode="numeric"
          autoComplete="one-time-code"
          maxLength={4}
          aria-label={t(c.enter)}
          disabled={state === "checking" || state === "ok"}
          onKeyDown={(e) => e.key === "Escape" && setState("idle")}
        />
      </label>
      {state !== "ok" && (
        <button type="button" className="lock-cancel" onClick={() => setState("idle")}>
          {t(c.cancel)}
        </button>
      )}
    </div>
  );
}

export function Soon() {
  return (
    <main className="soon-only">
      <PreviewLock />
    </main>
  );
}
