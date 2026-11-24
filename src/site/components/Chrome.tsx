"use client";

import Link from "next/link";
import { Fragment } from "react";
import { disciplines, profile } from "@/content/site/profile";
import { useLocale } from "../locale";
import { locales, localeMeta, ui } from "../i18n";

/** Plain words, like ryo.lu. The current language is solid; the others are quiet. */
export function LanguageSwitch() {
  const { locale, setLocale } = useLocale();
  return (
    <nav className="langs" aria-label="Language">
      {locales.map((l) => (
        <button
          key={l}
          type="button"
          lang={l}
          aria-current={l === locale ? "true" : undefined}
          className="lang-link"
          onClick={() => setLocale(l)}
        >
          {localeMeta[l].label}
        </button>
      ))}
    </nav>
  );
}

/** Only inner pages have a header, and all it holds is the way back. */
export function Header({ href = "/" }: { href?: string }) {
  const { t } = useLocale();
  return (
    <header className="header">
      <Link href={href} className="back">
        <span className="back-arrow" aria-hidden>
          ←
        </span>
        {t(ui.back)}
      </Link>
    </header>
  );
}

/** Under my name: what I work across, set small in spaced capitals with quiet slashes. */
export function Role() {
  const { t } = useLocale();
  return (
    <p className="role">
      {disciplines.map((d, i) => (
        <Fragment key={d.en}>
          {i > 0 && (
            <span className="role-sep" aria-hidden>
              /
            </span>
          )}
          <span className="role-word" style={{ "--w": i } as React.CSSProperties}>
            {t(d)}
          </span>
        </Fragment>
      ))}
    </p>
  );
}

export function Footer() {
  return (
    <footer className="footer">
      <LanguageSwitch />
      <span className="footer-end">
        <span className="footer-year">© {new Date().getFullYear()}</span>
        <button
          type="button"
          className="top-btn"
          aria-label="Back to top"
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        >
          <svg viewBox="0 0 16 16" aria-hidden>
            <path d="M8 13V3.5M4 7.5 8 3.5l4 4" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>
      </span>
    </footer>
  );
}

const Icon = {
  mail: (
    <svg viewBox="0 0 16 16" aria-hidden>
      <rect x="1.75" y="3.25" width="12.5" height="9.5" rx="2" fill="none" stroke="currentColor" strokeWidth="1.3" />
      <path d="m2.5 4.5 5.5 4 5.5-4" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  ),
  ig: (
    <svg viewBox="0 0 16 16" aria-hidden>
      <rect x="1.75" y="1.75" width="12.5" height="12.5" rx="3.5" fill="none" stroke="currentColor" strokeWidth="1.3" />
      <circle cx="8" cy="8" r="3" fill="none" stroke="currentColor" strokeWidth="1.3" />
      <circle cx="11.6" cy="4.4" r=".9" fill="currentColor" />
    </svg>
  ),
  linkedin: (
    <svg viewBox="0 0 16 16" aria-hidden>
      <rect x="1.75" y="1.75" width="12.5" height="12.5" rx="3" fill="none" stroke="currentColor" strokeWidth="1.3" />
      <circle cx="5.25" cy="5.1" r=".85" fill="currentColor" />
      <path d="M5.25 7.1v4.4M7.9 11.5V7.1m0 1.9c0-1.1.8-1.9 1.8-1.9s1.6.7 1.6 1.9v2.5" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  ),
  facebook: (
    <svg viewBox="0 0 16 16" aria-hidden>
      <circle cx="8" cy="8" r="6.25" fill="none" stroke="currentColor" strokeWidth="1.3" />
      <path d="M9.9 5.4h-.9c-.8 0-1.3.5-1.3 1.3v7.4M6.3 8.6h3.4" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  ),
};

/** Icons only. Hover (or focus) shows where each one goes; click opens it. */
export function Contact() {
  const handle = `@${profile.instagram.split("/").pop()}`;
  return (
    <div className="contact">
      <a className="btn btn-icon" href={`mailto:${profile.email}`} aria-label={profile.email} data-tip={profile.email}>
        {Icon.mail}
      </a>
      <a
        className="btn btn-icon"
        href={profile.instagram}
        target="_blank"
        rel="noreferrer"
        aria-label={`Instagram ${handle}`}
        data-tip={handle}
      >
        {Icon.ig}
      </a>
      <a className="btn btn-icon" href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn, themohamedb" data-tip="LinkedIn">
        {Icon.linkedin}
      </a>
      <a className="btn btn-icon" href={profile.facebook} target="_blank" rel="noreferrer" aria-label="Facebook, themb.so" data-tip="Facebook">
        {Icon.facebook}
      </a>
    </div>
  );
}
