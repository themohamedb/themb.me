"use client";

import Link from "next/link";
import { Fragment } from "react";
import { intro, profile, purpose } from "@/content/site/profile";
import { work } from "@/content/site/work";
import { writing } from "@/content/site/writing";
import { notes } from "@/content/site/notes";
import { useLocale } from "../locale";
import { ui, type L } from "../i18n";
import { formatDate } from "../format";
import { Contact, Footer, Role } from "./Chrome";
import { Folders } from "./Folders";
import { Logbook } from "./Logbook";
import { Shelf } from "./Shelf";
import { ToolsDock } from "./Tools";

const links: Record<string, { href: string; label: string }> = {
  nasiye: { href: profile.company.url, label: profile.company.name },
  hormuud: { href: profile.backer.url, label: profile.backer.name },
};

/** Turns "{nasiye}" tokens into inline links. */
export function Rich({ text }: { text: string }) {
  return (
    <>
      {text.split(/(\{\w+\})/).map((part, i) => {
        const link = links[part.slice(1, -1)];
        return link ? (
          <a key={i} href={link.href} target="_blank" rel="noreferrer" className="inline-link">
            {link.label}
          </a>
        ) : (
          <Fragment key={i}>{part}</Fragment>
        );
      })}
    </>
  );
}

function Section({ id, title, note, children, i }: { id: string; title: L; note?: L; children: React.ReactNode; i: number }) {
  const { t } = useLocale();
  return (
    <section id={id} className="section reveal" style={{ "--i": i } as React.CSSProperties} aria-labelledby={`${id}-h`}>
      <div className="section-head">
        <h2 id={`${id}-h`}>{t(title)}</h2>
        {note && <p className="section-note">{t(note)}</p>}
      </div>
      <div className="section-body">{children}</div>
    </section>
  );
}

/** Writing confirmed by Mohamed, plus the Craft Notes on design and UX laws that have been written. */
const entries = [
  ...writing.map((p) => ({ href: `/writing/${p.slug}`, title: p.title, date: p.date, draft: p.draft, tag: "" })),
  ...notes
    .filter((n) => n.status !== "planned" && n.date)
    .map((n) => ({ href: `/craft/${n.slug}`, title: n.title, date: n.date!, draft: n.status === "draft", tag: `Craft Note ${n.n}` })),
].sort((a, b) => b.date.localeCompare(a.date) || b.tag.localeCompare(a.tag));

export function Home() {
  const { t, locale } = useLocale();
  return (
    <div className="page">

      <main>
        <section className="hero reveal" style={{ "--i": 0 } as React.CSSProperties}>
          <h1 className="name">{profile.name}</h1>
          <Role />
          <div className="intro">
            <p className="intro-lead" style={{ "--l": 0 } as React.CSSProperties}>
              <Rich text={t(intro)} />
            </p>
            <p style={{ "--l": 1 } as React.CSSProperties}>{t(purpose)}</p>
          </div>
          <nav className="hero-links" aria-label="Sections" style={{ "--l": 2 } as React.CSSProperties}>
            {[
              ["#work", ui.work],
              ["#fun", ui.fun],
              ["#writing", ui.writing],
              ["#log", ui.log],
              ["#shelf", ui.shelf],
              ["/about", ui.about],
            ].map(([href, label]) => (
              <a key={href as string} href={href as string}>
                {t(label as L)}
              </a>
            ))}
          </nav>
        </section>

        <Section id="work" title={ui.work} note={ui.workNote} i={1}>
          <Folders items={work.filter((c) => !c.fun)} />
        </Section>

        <Section id="fun" title={ui.fun} note={ui.funNote} i={2}>
          <Folders items={work.filter((c) => c.fun)} />
        </Section>

        <Section id="log" title={ui.log} note={ui.logNote} i={3}>
          <Logbook />
        </Section>

        <Section id="writing" title={ui.writing} i={4}>
          <ol className="rows">
            {entries.map((e) => (
              <li key={e.href}>
                <Link href={e.href} className="row row-link">
                  <time className="row-date" dateTime={e.date}>
                    {formatDate(e.date, locale, { month: "short", year: "numeric" })}
                  </time>
                  <span className="row-title" dir="auto">
                    {e.title}
                    {e.tag && <span className="row-tag">{e.tag}</span>}
                  </span>
                  <span className="row-arrow" aria-hidden>
                    →
                  </span>
                </Link>
              </li>
            ))}
          </ol>
        </Section>

        <Section id="shelf" title={ui.shelf} note={ui.shelfNote} i={5}>
          <Shelf />
        </Section>

        <Section id="contact" title={ui.contact} i={6}>
          <Contact />
        </Section>
      </main>

      <Footer />
      <ToolsDock />
    </div>
  );
}
