"use client";

import { about, profile, experience } from "@/content/site/profile";
import { useLocale } from "../locale";
import { ui } from "../i18n";
import { Header, Contact, Footer, Role } from "./Chrome";
import { Rich } from "./Home";

/** About me: one column of plain paragraphs, the first one a little louder. */
export function AboutView() {
  const { t } = useLocale();
  return (
    <div className="page">
      <Header />
      <article className="article">
        <header className="article-head reveal" style={{ "--i": 0 } as React.CSSProperties}>
          <p className="eyebrow">{t(ui.about)}</p>
          <h1>{profile.name}</h1>
          <Role />
        </header>
        <div className="prose about reveal" style={{ "--i": 1 } as React.CSSProperties}>
          {about.map((p, i) => (
            <p key={p.en} className={i === 0 ? "about-lead" : undefined}>
              <Rich text={t(p)} />
            </p>
          ))}
        </div>
        <section className="prose about" aria-labelledby="experience-heading">
          <h2 id="experience-heading">{t({ en: "Experience", so: "Khibradda shaqada", ar: "الخبرة المهنية" })}</h2>
          {experience.map((role) => (
            <section key={role.company}>
              <h3>{t(role.title)}</h3>
              <p><strong>{role.company}</strong> · {role.dates}</p>
              <p>{t(role.description)}</p>
            </section>
          ))}
        </section>
        <div className="article-foot">
          <Contact />
        </div>
      </article>
      <Footer />
    </div>
  );
}
