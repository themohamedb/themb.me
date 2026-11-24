"use client";

import Link from "next/link";
import { projects, type Project } from "@/content/site/projects";
import { useLocale } from "../locale";
import type { L } from "../i18n";
import { Footer, Header } from "../components/Chrome";

/** The frame every side project sits in: back link, name, meaning, then the tool. */
export function PlayShell({
  project,
  wide,
  children,
}: {
  project: Project;
  wide?: boolean;
  children: React.ReactNode;
}) {
  const { t } = useLocale();
  return (
    <div className={`page ${wide ? "page-wide" : ""}`}>
      <Header href="/play" />
      <main className="play">
        <header className="play-head reveal" style={{ "--h": project.hue } as React.CSSProperties}>
          <span className="play-glyph" aria-hidden>
            {project.glyph}
          </span>
          <div>
            <h1 className="play-name">{project.name}</h1>
            <p className="play-meaning">{t(project.meaning)}</p>
          </div>
        </header>
        <div className="reveal" style={{ "--i": 1 } as React.CSSProperties}>
          {children}
        </div>
      </main>
      <Footer />
    </div>
  );
}

/** Tiles for the hub and the logbook. */
export function ProjectTiles({ compact }: { compact?: boolean }) {
  const { t } = useLocale();
  return (
    <ul className={`tiles ${compact ? "tiles-compact" : ""}`}>
      {projects.map((p, i) => (
        <li key={p.slug} style={{ "--i": i } as React.CSSProperties}>
          <Link
            href={p.href}
            className="ptile"
            style={{ "--h": p.hue } as React.CSSProperties}
            {...(p.external ? { target: "_blank", rel: "noreferrer" } : {})}
          >
            <span className="ptile-glyph" aria-hidden>
              {p.glyph}
            </span>
            <span className="ptile-text">
              <span className="ptile-name">
                {p.name} <span className="ptile-meaning">{t(p.meaning)}</span>
              </span>
              {!compact && <span className="ptile-blurb">{t(p.blurb)}</span>}
            </span>
            <span className="row-arrow" aria-hidden>
              {p.external ? "↗" : "→"}
            </span>
          </Link>
        </li>
      ))}
    </ul>
  );
}

export const playCopy = {
  title: { en: "Building", so: "Waxa aan dhisayo", ar: "ما أبنيه" },
  sub: {
    en: "Things I've made on the side: a tool you can use today, and a design system in progress.",
    so: "Waxyaabo aan dhinac ka sameeyay: qalab aad maanta isticmaali karto, iyo nidaam naqshadeed oo socda.",
    ar: "أشياء صنعتها جانباً: أداة يمكنك استخدامها اليوم، ونظام تصميم قيد العمل.",
  },
  all: { en: "Everything I’m building", so: "Wax kasta oo aan dhisayo", ar: "كل ما أبنيه" },
} satisfies Record<string, L>;

export function PlayHub() {
  const { t } = useLocale();
  return (
    <div className="page">
      <Header />
      <main className="play">
        <header className="article-head reveal">
          <h1>{t(playCopy.title)}</h1>
          <p className="lede">{t(playCopy.sub)}</p>
        </header>
        <div className="reveal" style={{ "--i": 1, marginTop: 32 } as React.CSSProperties}>
          <ProjectTiles />
        </div>
      </main>
      <Footer />
    </div>
  );
}
