"use client";

import { createContext, useCallback, useContext, useEffect, useState } from "react";
import { isLocale, localeMeta, pick, type L, type Locale } from "./i18n";

type Ctx = { locale: Locale; setLocale: (l: Locale) => void; t: (v: L | string) => string };

const LocaleContext = createContext<Ctx | null>(null);

function apply(locale: Locale) {
  const html = document.documentElement;
  html.lang = locale;
  html.dir = localeMeta[locale].dir;
  document.cookie = `locale=${locale}; path=/; max-age=31536000; samesite=lax`;
}

export function LocaleProvider({ initial, children }: { initial: Locale; children: React.ReactNode }) {
  const [locale, setState] = useState<Locale>(initial);

  const setLocale = useCallback((next: Locale) => {
    // Blur-swap: fade the text out, change language, fade back in.
    const html = document.documentElement;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) {
      apply(next);
      setState(next);
      return;
    }
    html.dataset.swapping = "true";
    window.setTimeout(() => {
      apply(next);
      setState(next);
      requestAnimationFrame(() => {
        delete html.dataset.swapping;
      });
    }, 160);
  }, []);

  // Support ?locale=so links, like ryo.lu.
  useEffect(() => {
    const param = new URLSearchParams(window.location.search).get("locale");
    if (isLocale(param) && param !== locale) {
      apply(param);
      setState(param);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const t = useCallback((v: L | string) => pick(v, locale), [locale]);

  return <LocaleContext.Provider value={{ locale, setLocale, t }}>{children}</LocaleContext.Provider>;
}

export function useLocale() {
  const ctx = useContext(LocaleContext);
  if (!ctx) throw new Error("useLocale must be used inside LocaleProvider");
  return ctx;
}

/** Inline translated text for use inside server components. */
export function T({ v }: { v: L | string }) {
  return <>{useLocale().t(v)}</>;
}
