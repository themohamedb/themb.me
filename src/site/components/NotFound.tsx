"use client";

import Link from "next/link";
import { useLocale } from "../locale";
import type { L } from "../i18n";
import { Footer } from "./Chrome";

const c = {
  title: { en: "This page isn't here.", so: "Boggan lama helin.", ar: "هذه الصفحة غير موجودة." },
  body: {
    en: "It may have moved, or the link has a typo. Everything else is where you left it.",
    so: "Waxaa laga yaabaa in la wareejiyay, ama link-ga uu qalad ku jiro. Wax kasta oo kale meeshoodii ayay joogaan.",
    ar: "ربما نُقلت، أو في الرابط خطأ. كل شيء آخر في مكانه.",
  },
  home: { en: "Home", so: "Bogga hore", ar: "الرئيسية" },
  work: { en: "Work", so: "Shaqo", ar: "أعمال" },
  writing: { en: "Writing", so: "Qoraallo", ar: "كتابات" },
} satisfies Record<string, L>;

/** A 404 that says what happened and where to go next. No dead end. */
export function NotFound() {
  const { t } = useLocale();
  return (
    <div className="page">
      <main className="nf reveal">
        <p className="nf-code">404</p>
        <h1>{t(c.title)}</h1>
        <p>{t(c.body)}</p>
        <nav className="nf-links">
          <Link href="/">{t(c.home)}</Link>
          <Link href="/#work">{t(c.work)}</Link>
          <Link href="/#writing">{t(c.writing)}</Link>
        </nav>
      </main>
      <Footer />
    </div>
  );
}
