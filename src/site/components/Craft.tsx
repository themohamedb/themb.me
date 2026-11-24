"use client";

import Link from "next/link";
import { notes, notesIntro, seasonOne, type CraftNote } from "@/content/site/notes";
import { useLocale } from "../locale";
import { ui, type L } from "../i18n";
import { formatDate } from "../format";
import { Contact, Footer, Header } from "./Chrome";

const c = {
  season: { en: "Season one", so: "Xilli koowaad", ar: "الموسم الأول" },
  written: { en: "written", so: "la qoray", ar: "مكتوبة" },
  of: { en: "of", so: "ka mid ah", ar: "من" },
  planned: { en: "Planned", so: "Qorshaysan", ar: "مخطط" },
  all: { en: "All Craft Notes", so: "Dhammaan Craft Notes", ar: "كل Craft Notes" },
  how: { en: "How every note works", so: "Sida qoraal kasta u shaqeeyo", ar: "كيف تعمل كل ملاحظة" },
  englishOnly: {
    en: "",
    so: "Craft Notes hadda waxaa lagu qoraa Ingiriis kaliya.",
    ar: "ملاحظات Craft Notes مكتوبة بالإنجليزية فقط حالياً.",
  },
} satisfies Record<string, L>;

const parts = ["The observation", "The idea", "The science", "In the wild", "My take", "The craft rule"];

/** Season progress: one bar per note, filled when written. */
function Season() {
  const { t } = useLocale();
  const done = seasonOne.filter((n) => n.status !== "planned").length;
  return (
    <div className="season">
      <span>
        {t(c.season)} · {done} {t(c.of)} {seasonOne.length} {t(c.written)}
      </span>
      <span className="season-bars" aria-hidden>
        {seasonOne.map((n, i) => (
          <i key={n.n} data-on={n.status !== "planned"} style={{ "--i": i } as React.CSSProperties} />
        ))}
      </span>
    </div>
  );
}

function NoteRow({ n }: { n: CraftNote }) {
  const { t } = useLocale();
  const inner = (
    <>
      <span className="note-n">{n.n}</span>
      <span className="note-title" dir="ltr" lang="en">
        {n.title}
      </span>
      <span className="note-type" dir="ltr">
        {n.status === "planned" ? t(c.planned) : n.type}
      </span>
    </>
  );
  return (
    <li>
      {n.status === "planned" ? (
        <div className="note-row note-planned">{inner}</div>
      ) : (
        <Link href={`/craft/${n.slug}`} className="note-row row-link">
          {inner}
        </Link>
      )}
    </li>
  );
}

/** The home-page section. */
export function CraftSection({ limit = 6 }: { limit?: number }) {
  const { t } = useLocale();
  return (
    <div className="craft">
      <Season />
      <ol className="note-list">
        {notes.slice(0, limit).map((n) => (
          <NoteRow key={n.n} n={n} />
        ))}
      </ol>
      <Link href="/craft" className="play-all">
        {t(c.all)} ({notes.length}) →
      </Link>
    </div>
  );
}

/** /craft — the whole series, and the format explained. */
export function CraftIndex() {
  const { t } = useLocale();
  return (
    <div className="page">
      <Header />
      <main>
        <header className="article-head reveal">
          <h1>{notesIntro.title}</h1>
          <p className="lede">{notesIntro.sub}</p>
        </header>
        <section className="reveal format" style={{ "--i": 1 } as React.CSSProperties}>
          <p className="sub-title">{t(c.how)}</p>
          <ol className="format-steps" dir="ltr" lang="en">
            {parts.map((p, i) => (
              <li key={p}>
                <span>{String(i + 1).padStart(2, "0")}</span>
                {p}
              </li>
            ))}
          </ol>
        </section>
        <section className="reveal" style={{ "--i": 2, marginTop: 28 } as React.CSSProperties}>
          <Season />
          <ol className="note-list">
            {notes.map((n) => (
              <NoteRow key={n.n} n={n} />
            ))}
          </ol>
        </section>
      </main>
      <Footer />
    </div>
  );
}

/** /craft/[slug] — one note, six parts. */
export function NoteView({ note }: { note: CraftNote }) {
  const { t, locale } = useLocale();
  const i = notes.findIndex((n) => n.slug === note.slug);
  const next = notes.slice(i + 1).find((n) => n.status !== "planned");
  return (
    <div className="page">
      <Header href="/craft" />
      <article className="article note" lang="en" dir="ltr">
        <header className="article-head reveal">
          <p className="eyebrow">
            Craft Note {note.n}
            {note.date && <> · {formatDate(note.date, "en", { day: "numeric", month: "long", year: "numeric" })}</>}
            {note.status === "draft" && <span className="badge">{t(ui.draft)}</span>}
          </p>
          <h1 className="note-h1">{note.title}</h1>
          {note.principle && (
            <p className="lede">
              The principle behind it: <b>{note.principle}</b> · {note.type}
            </p>
          )}
        </header>
        {locale !== "en" && (
          <p className="lang-note" lang={locale} dir={locale === "ar" ? "rtl" : "ltr"}>
            {t(c.englishOnly)}
          </p>
        )}

        <div className="note-body reveal" style={{ "--i": 1 } as React.CSSProperties}>
          {note.observation && (
            <section className="part">
              <h2 className="part-h">
                <span>01</span> The observation
              </h2>
              <p className="observation">{note.observation}</p>
            </section>
          )}
          {note.idea && (
            <section className="part">
              <h2 className="part-h">
                <span>02</span> The idea
              </h2>
              {note.idea.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </section>
          )}
          {note.science && (
            <section className="part">
              <h2 className="part-h">
                <span>03</span> The science
              </h2>
              <p>{note.science.text}</p>
              <ul className="sources">
                {note.science.sources.map((s) => (
                  <li key={s.href}>
                    <a href={s.href} target="_blank" rel="noreferrer">
                      {s.label} ↗
                    </a>
                  </li>
                ))}
              </ul>
            </section>
          )}
          {note.wild && (
            <section className="part">
              <h2 className="part-h">
                <span>04</span> In the wild
              </h2>
              <ul className="wild">
                {note.wild.map((w) => (
                  <li key={w.product}>
                    <b>{w.product}</b>
                    <p>{w.text}</p>
                  </li>
                ))}
              </ul>
            </section>
          )}
          {note.take && (
            <section className="part">
              <h2 className="part-h">
                <span>05</span> My take
              </h2>
              {note.take.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </section>
          )}
          {note.rule && (
            <section className="part">
              <h2 className="part-h">
                <span>06</span> The craft rule
              </h2>
              <blockquote className="rule">
                <p>{note.rule}</p>
                <footer>Craft Note {note.n} · MB</footer>
              </blockquote>
            </section>
          )}
        </div>

        {next && (
          <Link href={`/craft/${next.slug}`} className="next-card">
            <span className="eyebrow">Next · {next.n}</span>
            <span className="next-title">{next.title}</span>
            <span className="row-arrow" aria-hidden>
              →
            </span>
          </Link>
        )}
        <div className="article-foot">
          <Contact />
        </div>
      </article>
      <Footer />
    </div>
  );
}
