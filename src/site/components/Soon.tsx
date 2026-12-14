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

type State = "open" | "checking" | "wrong" | "offline" | "ok";

/** Four code boxes. Shown only after the wordmark is clicked. */
function PreviewLock({ onClose }: { onClose: () => void }) {
  const { t } = useLocale();
  const [state, setState] = useState<State>("open");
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
          onKeyDown={(e) => e.key === "Escape" && onClose()}
        />
      </label>
      {state !== "ok" && (
        <button type="button" className="lock-cancel" onClick={onClose}>
          {t(c.cancel)}
        </button>
      )}
    </div>
  );
}

/** Local time in Mogadishu, ticking. Empty until mounted so server and client agree. */
function Clock() {
  const [now, setNow] = useState("");
  useEffect(() => {
    const fmt = new Intl.DateTimeFormat("en-US", { timeZone: "Africa/Mogadishu", hour: "numeric", minute: "2-digit" });
    const tick = () => setNow(fmt.format(new Date()).toLowerCase());
    tick();
    const id = window.setInterval(tick, 15_000);
    return () => window.clearInterval(id);
  }, []);
  return <span className="moka-time">{now}</span>;
}

export function Soon({ fonts }: { fonts: string }) {
  const [locking, setLocking] = useState(false);
  return (
    <main className={`moka ${fonts}`}>
      <h1 className="moka-mark">
        <button type="button" onClick={() => setLocking(true)}>
          themb
        </button>
      </h1>
      <div className="moka-foot">
        {locking ? (
          <PreviewLock onClose={() => setLocking(false)} />
        ) : (
          <>
            <p className="moka-line">coming soon.</p>
            <p className="moka-meta">
              <span>mogadishu</span>
              <span aria-hidden>·</span>
              <Clock />
            </p>
          </>
        )}
      </div>
    </main>
  );
}
