"use client";

import { typing } from "@/content/site/log";
import { useLocale } from "../locale";
import type { L } from "../i18n";
import { Footer, Header } from "./Chrome";
import { TypingChallenge } from "./TypingChallenge";

const c = {
  title: { en: "Typing challenge", so: "Tartanka garaacidda", ar: "تحدي الكتابة" },
  sub: {
    en: "Type a short passage. The clock starts on your first key. See your speed, then download your card.",
    so: "Garaac qoraal gaaban. Saacaddu waxay bilaabataa marka aad riixdo xarafka ugu horreeya. Arag xawaarahaaga, kadibna soo deji kaarkaaga.",
    ar: "اكتب نصاً قصيراً. يبدأ الوقت مع أول حرف. شاهد سرعتك، ثم نزّل بطاقتك.",
  },

} satisfies Record<string, L>;

/** /type — the challenge on its own page, easy to share. */
export function TypePage() {
  const { t } = useLocale();
  return (
    <div className="page">
      <Header />
      <main>
        <header className="article-head reveal">
          <h1>{t(c.title)}</h1>
          <p className="lede">{t(c.sub)}</p>
        </header>
        <div className="reveal" style={{ "--i": 1, marginTop: 28 } as React.CSSProperties}>
          <TypingChallenge best={typing.best} />
        </div>
      </main>
      <Footer />
    </div>
  );
}
