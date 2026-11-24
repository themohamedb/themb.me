"use client";

import { useEffect, useRef, useState } from "react";
import { profile } from "@/content/site/profile";
import { useLocale } from "../locale";
import { ui, type L } from "../i18n";
import { Contact, Footer, Role } from "./Chrome";

const c = {
  line: {
    en: "A new version of this site is almost ready.",
    so: "Nooc cusub oo boggan ah ayaa ku dhow inuu diyaar noqdo.",
    ar: "نسخة جديدة من هذا الموقع أوشكت أن تكون جاهزة.",
  },
  more: {
    en: "Case studies, a logbook of small wins, a bookshelf, and a few tools I built for fun. Until then, say hello.",
    so: "Daraasado, diiwaan guulo yaryar, khaanad buugaag, iyo qalab aan u sameeyay madadaalo. Inta ka horraysa, salaan ii soo dir.",
    ar: "دراسات حالة، وسجل لانتصارات صغيرة، ورف كتب، وبعض الأدوات التي صنعتها للمتعة. حتى ذلك الحين، تواصل معي.",
  },
  building: { en: "Building", so: "Waa la dhisayaa", ar: "قيد البناء" },
  preview: { en: "Preview", so: "Eeg", ar: "معاينة" },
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

/** The little preview lock: a pill that opens into four boxes. */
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
      <button type="button" className="lock-pill" onClick={() => setState("open")}>
        <svg viewBox="0 0 16 16" aria-hidden>
          <rect x="3" y="7" width="10" height="7" rx="2" fill="none" stroke="currentColor" strokeWidth="1.3" />
          <path d="M5.5 7V5a2.5 2.5 0 0 1 5 0v2" fill="none" stroke="currentColor" strokeWidth="1.3" />
        </svg>
        {t(c.preview)}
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
  const { t } = useLocale();
  return (
    <div className="page soon">
      <main className="soon-main">
        <section className="hero reveal">
          <h1 className="name">{profile.name}</h1>
          <Role />
          <p className="soon-line">{t(c.line)}</p>
          <p className="soon-more">{t(c.more)}</p>
          <p className="soon-status">
            <span className="clock-dot" aria-hidden />
            {t(c.building)}
          </p>
        </section>
        <div className="reveal" style={{ "--i": 1 } as React.CSSProperties}>
          <Contact />
        </div>
        <div className="soon-lock reveal" style={{ "--i": 2 } as React.CSSProperties}>
          <PreviewLock />
        </div>
      </main>
      <Footer />
    </div>
  );
}
