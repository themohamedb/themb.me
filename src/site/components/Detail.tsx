"use client";

import Image from "next/image";
import Link from "next/link";
import type { CaseStudy } from "@/content/site/work";
import type { Post } from "@/content/site/writing";
import { useLocale } from "../locale";
import { ui } from "../i18n";
import { formatDate } from "../format";
import { Header, Contact, Footer } from "./Chrome";
import { Sketch, type SketchKind } from "./Sketch";

const isPhone = (k: SketchKind) => k.startsWith("phone");

const later = { en: "Results to follow.", so: "Natiijooyinka ayaa soo socda.", ar: "النتائج قريباً." };

/**
 * A paragraph that may hold a note to myself in [brackets], like "[Add the real numbers here]".
 * Locally the note stays visible as a reminder; on the live site readers see a calm placeholder.
 */
function Para({ text }: { text: string }) {
  const { t } = useLocale();
  const parts = text.split(/(\[[^\]]+\])/);
  if (parts.length === 1) return <p>{text}</p>;
  return (
    <p>
      {parts.map((part, i) =>
        /^\[.*\]$/.test(part) ? (
          <span key={i} className="todo">
            {process.env.NODE_ENV === "production" ? t(later) : part}
          </span>
        ) : (
          part
        ),
      )}
    </p>
  );
}

/** A stage that keeps sketches the same visual size across screens, like a framed photo. */
function Stage({ kind, label, hue, wide }: { kind: SketchKind; label?: string; hue: number; wide?: boolean }) {
  return (
    <div className={`stage ${isPhone(kind) ? "stage-phone" : "stage-wide"} ${wide ? "stage-full" : ""}`} style={{ "--h": hue } as React.CSSProperties}>
      {label && <span className="stage-label">{label}</span>}
      <Sketch kind={kind} className="stage-art" />
    </div>
  );
}

const before = { en: "Before", so: "Kahor", ar: "قبل" };
const after = { en: "After", so: "Kadib", ar: "بعد" };
const next = { en: "Next", so: "Xiga", ar: "التالي" };

export function CaseStudyView({ c, nextCase }: { c: CaseStudy; nextCase: CaseStudy }) {
  const { t } = useLocale();
  return (
    <div className="page">
      <Header />
      <article className="article">
        <header className="article-head reveal" style={{ "--i": 0 } as React.CSSProperties}>
          <p className="eyebrow">
            {t(c.kind)} · {c.year}
            {c.draft && <span className="badge">{t(ui.draft)}</span>}
          </p>
          <h1>{t(c.title)}</h1>
          <p className="lede">{t(c.summary)}</p>
          {c.notice && <p className="shot-note case-notice">{t(c.notice)}</p>}
          <dl className="facts">
            {c.facts.map((f) => (
              <div key={f.label.en}>
                <dt>{t(f.label)}</dt>
                <dd dir="auto">{t(f.value)}</dd>
              </div>
            ))}
          </dl>
        </header>

        <div className="prose reveal" style={{ "--i": 2 } as React.CSSProperties}>
          {c.blocks.map((b, i) => {
            switch (b.type) {
              case "text":
                return (
                  <section key={i}>
                    {b.heading && <h2>{t(b.heading)}</h2>}
                    {b.body.map((p, j) => (
                      <Para key={j} text={t(p)} />
                    ))}
                  </section>
                );
              case "list":
                return (
                  <section key={i}>
                    <h2>{t(b.heading)}</h2>
                    <ul>
                      {b.items.map((it) => (
                        <li key={it.en}>{t(it)}</li>
                      ))}
                    </ul>
                  </section>
                );
              case "versions":
                return (
                  <ol key={i} className="versions bleed" style={{ "--h": c.hue } as React.CSSProperties}>
                    {b.items.map((v, k) => (
                      <li key={v.tag} className="version" style={{ "--k": k } as React.CSSProperties}>
                        <div className="version-stage">
                          <Sketch kind={v.sketch} className="version-art" />
                        </div>
                        <span className="version-tag">{v.tag}</span>
                        <p className="version-title">{t(v.title)}</p>
                        <p className="version-body">{t(v.body)}</p>
                      </li>
                    ))}
                  </ol>
                );
              case "compare":
                return (
                  <figure key={i} className="figure bleed">
                    <div className="compare">
                      <Stage kind={b.before} label={t(before)} hue={c.hue} />
                      <Stage kind={b.after} label={t(after)} hue={c.hue} />
                    </div>
                    <figcaption>{t(b.caption)}</figcaption>
                  </figure>
                );
              case "screens":
                return (
                  <figure key={i} className="figure bleed">
                    <ul className="screens">
                      {b.items.map((it) => (
                        <li key={it.src} className="screen">
                          <Image src={it.src} width={465} height={1000} alt="" sizes="(max-width: 600px) 45vw, 170px" />
                          <p className="screen-label">{t(it.label)}</p>
                          <p className="screen-body">{t(it.body)}</p>
                        </li>
                      ))}
                    </ul>
                    <figcaption>{t(b.caption)}</figcaption>
                  </figure>
                );
              case "image":
                return (
                  <figure key={i} className={`figure shot ${b.narrow ? "shot-narrow" : "bleed"}`}>
                    <Image src={b.src} width={b.width} height={b.height} alt={t(b.alt)} sizes="(max-width: 760px) 100vw, 720px" />
                    <figcaption>
                      {t(b.caption)}
                      {b.note && <span className="shot-note">{t(b.note)}</span>}
                    </figcaption>
                  </figure>
                );
              case "figure":
                return (
                  <figure key={i} className="figure bleed">
                    <Stage kind={b.sketch} hue={c.hue} wide={b.wide} />
                    <figcaption>{t(b.caption)}</figcaption>
                  </figure>
                );
            }
          })}
        </div>

        <Link href={`/work/${nextCase.slug}`} className="next-card" style={{ "--h": nextCase.hue } as React.CSSProperties}>
          <span className="eyebrow">{t(next)}</span>
          <span className="next-title">{t(nextCase.title)}</span>
          <span className="row-arrow" aria-hidden>
            →
          </span>
        </Link>

        <div className="article-foot">
          <Contact />
        </div>
      </article>
      <Footer />
    </div>
  );
}

export function PostView({ post }: { post: Post }) {
  const { t, locale } = useLocale();
  return (
    <div className="page">
      <Header />
      <article className="article">
        <header className="article-head reveal" style={{ "--i": 0 } as React.CSSProperties}>
          <p className="eyebrow">
            <time dateTime={post.date}>{formatDate(post.date, locale, { day: "numeric", month: "long", year: "numeric" })}</time>
            {post.draft && <span className="badge">{t(ui.draft)}</span>}
          </p>
          <h1 lang="en" dir="ltr">{post.title}</h1>
        </header>
        {locale !== "en" && <p className="lang-note">{t(ui.englishOnly)}</p>}
        <div className="prose reveal" style={{ "--i": 1 } as React.CSSProperties} lang="en" dir="ltr">
          {post.body.map((p, i) => (
            <p key={i}>{p}</p>
          ))}
          {post.caseStudy && <p><Link href={`/work/${post.caseStudy}`}>View the Nasiye redesign and screen examples →</Link></p>}
        </div>
        <div className="article-foot">
          <Contact />
        </div>
      </article>
      <Footer />
    </div>
  );
}
