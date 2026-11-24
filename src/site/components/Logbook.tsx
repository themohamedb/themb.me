"use client";

import { useMemo, useState } from "react";
import { log as allLog, logKinds, logbookKinds, type LogKind } from "@/content/site/log";

const log = allLog.filter((e) => logbookKinds.includes(e.kind));
import { pick } from "../i18n";
import { useLocale } from "../locale";
import { ui } from "../i18n";
import { formatDate } from "../format";
import { LogPanel, panelReplacesList } from "./LogPanels";
import { watching } from "@/content/site/watching";

const COLLAPSED = 6;

export function Logbook() {
  const { t, locale } = useLocale();
  const [kind, setKind] = useState<LogKind | "all">("all");
  const [open, setOpen] = useState(false);

  // Filters follow the order in logKinds (Typing first), showing only kinds that have entries.
  // "This week" lives in its own list, so it shows whenever there's something on it.
  const count = (k: LogKind) => (k === "watching" ? watching.length : log.filter((e) => e.kind === k).length);
  const kinds = useMemo(() => logbookKinds.filter((k) => count(k) > 0), []);
  const filtered = kind === "all" ? log : log.filter((e) => e.kind === kind);
  const visible = open ? filtered : filtered.slice(0, COLLAPSED);
  const showList = !panelReplacesList.has(kind);

  function choose(k: LogKind | "all") {
    setKind(k);
    setOpen(false);
  }

  return (
    <div className="logbook">
      <div className="chips" role="group" aria-label={t(ui.log)}>
        {(["all", ...kinds] as const).map((k) => (
          <button key={k} type="button" className="chip" aria-pressed={kind === k} onClick={() => choose(k)}>
            {k === "all" ? t(ui.all) : t(logKinds[k])}
          </button>
        ))}
      </div>

      <div key={kind} className="log-view">
        {kind !== "all" && <LogPanel kind={kind} items={filtered} />}

        {showList && (
          <>
            <ol className="rows">
              {visible.map((e) => (
                <li key={e.date + pick(e.title, "en")} className="row">
                  <time className="row-date" dateTime={e.date}>
                    {formatDate(e.date, locale, { month: "short", day: "numeric" })}
                  </time>
                  <span className="row-title" dir="auto">
                    {e.href ? <a href={e.href} {...(e.href.startsWith("http") ? { target: "_blank", rel: "noreferrer" } : {})}>{t(e.title)}</a> : t(e.title)}
                  </span>
                  {e.meta && (
              <span className="row-meta" dir="auto">
                {t(e.meta)}
              </span>
            )}
                </li>
              ))}
            </ol>

            {filtered.length > COLLAPSED && (
              <button type="button" className="more" onClick={() => setOpen((o) => !o)} aria-expanded={open}>
                {open ? t(ui.showLess) : `${t(ui.showAll)} (${filtered.length})`}
              </button>
            )}
          </>
        )}
      </div>
    </div>
  );
}
