"use client";

import Link from "next/link";
import type { CaseStudy } from "@/content/site/work";
import { useLocale } from "../locale";

/** A small folder that opens on hover. Pure CSS, no sketches inside, so it stays light. */
function MiniFolder({ hue }: { hue: number }) {
  return (
    <span className="mini" style={{ "--h": hue } as React.CSSProperties} aria-hidden>
      <span className="mini-back" />
      <span className="mini-paper mini-paper-1" />
      <span className="mini-paper mini-paper-2" />
      <span className="mini-front" />
    </span>
  );
}

export function Folders({ items }: { items: CaseStudy[] }) {
  const { t } = useLocale();
  return (
    <ol className="cases">
      {items.map((c) => (
        <li key={c.slug}>
          <Link href={`/work/${c.slug}`} className="case">
            <MiniFolder hue={c.hue} />
            <span className="case-text">
              <span className="case-title">
                {t(c.title)}
              </span>
              <span className="case-summary">{t(c.summary)}</span>
            </span>
            <span className="case-meta">
              <span>{t(c.kind)}</span>
              <span className="case-year">{c.year}</span>
            </span>
          </Link>
        </li>
      ))}
    </ol>
  );
}
