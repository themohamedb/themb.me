"use client";

import { useMemo, useState } from "react";
import { thisWeek, totalTime, watching, weekBefore, type WatchItem, type WatchKind } from "@/content/site/watching";
import { useLocale } from "../locale";
import type { L } from "../i18n";
import { formatDate } from "../format";

const c = {
  thisWeek: { en: "This week", so: "Toddobaadkan", ar: "هذا الأسبوع" },
  lastWeek: { en: "Last week", so: "Toddobaadkii hore", ar: "الأسبوع الماضي" },
  archive: { en: "Archive", so: "Kaydka", ar: "الأرشيف" },
  now: { en: "Now playing", so: "Hadda socda", ar: "يُعرض الآن" },
  current: { en: "Watching now", so: "Hadda daawanaya", ar: "أشاهده الآن" },
  also: { en: "Also this week", so: "Sidoo kale toddobaadkan", ar: "أيضاً هذا الأسبوع" },
  weekOf: { en: "Week of", so: "Toddobaadka", ar: "أسبوع" },
  videos: { en: "videos", so: "muuqaal", ar: "فيديوهات" },
  topics: { en: "topics", so: "mowduuc", ar: "مواضيع" },
  play: { en: "Play", so: "Daar", ar: "تشغيل" },
  playHere: { en: "Play here", so: "Halkan ka daar", ar: "شغّل هنا" },
  myTake: { en: "My take", so: "Aragtidayda", ar: "رأيي" },
  all: { en: "All", so: "Dhammaan", ar: "الكل" },
  empty: { en: "Nothing logged for this week.", so: "Waxba looma diiwaangelin toddobaadkan.", ar: "لم يُسجَّل شيء لهذا الأسبوع." },
  emptyHint: {
    en: "Some weeks are for building, not watching.",
    so: "Toddobaadyada qaar waxaa loogu talagalay dhisid, ee ma aha daawasho.",
    ar: "بعض الأسابيع للبناء، لا للمشاهدة.",
  },
} satisfies Record<string, L>;

const kinds: Record<WatchKind, L> = {
  podcast: { en: "Podcast", so: "Podcast", ar: "بودكاست" },
  video: { en: "Video", so: "Muuqaal", ar: "فيديو" },
  talk: { en: "Talk", so: "Khudbad", ar: "محاضرة" },
  interview: { en: "Interview", so: "Wareysi", ar: "مقابلة" },
};

const thumb = (id: string, hd = false) => `https://i.ytimg.com/vi/${id}/${hd ? "maxresdefault" : "hqdefault"}.jpg`;
const embed = (id: string) => `https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0&modestbranding=1`;

/** The player, only mounted once someone presses play. */
function Player({ item }: { item: WatchItem }) {
  return (
    <div className="wplayer">
      <iframe src={embed(item.id)} title={item.title} allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowFullScreen />
    </div>
  );
}

/** A small thumbnail that starts the video. */
function Thumb({ item, onPlay, size = "md" }: { item: WatchItem; onPlay: () => void; size?: "sm" | "md" }) {
  const { t } = useLocale();
  return (
    <button type="button" className={`wthumb wthumb-${size}`} onClick={onPlay} aria-label={`${t(c.play)}: ${item.title}`}>
      <img src={thumb(item.id)} alt="" loading="lazy" />
      <span className="wthumb-play" aria-hidden>
        <svg viewBox="0 0 16 16">
          <path d="M5 3.2v9.6c0 .5.5.8.9.5l7.2-4.8c.4-.3.4-.8 0-1.1L5.9 2.7c-.4-.3-.9 0-.9.5Z" fill="currentColor" />
        </svg>
      </span>
    </button>
  );
}

/** Related topics and skills, as one quiet line of text. */
function Tags({ item }: { item: WatchItem }) {
  return (
    <p className="wline" dir="auto" lang="en">
      <span>{item.topics.join(", ")}</span>
      <span aria-hidden> · </span>
      <span className="wline-skills">{item.skills.join(", ")}</span>
    </p>
  );
}

function NowPlaying({ item }: { item: WatchItem }) {
  const { t } = useLocale();
  const [playing, setPlaying] = useState(false);
  return (
    <article className="wnow">
      <div className="wnow-row">
        <Thumb item={item} onPlay={() => setPlaying(true)} />
        <div className="wnow-text">
          <p className="tv-now" data-playing={playing}>
            {playing && (
              <span className="tv-eq" aria-hidden>
                <i />
                <i />
                <i />
              </span>
            )}
            {playing ? t(c.now) : t(c.current)} · {t(kinds[item.kind])} · {item.length}
          </p>
          <h3 className="wnow-title" dir="auto">
            {item.title}
          </h3>
          <p className="tv-channel" dir="auto">
            {item.channel}
          </p>
        </div>
      </div>
      {playing && <Player item={item} />}
      <p className="wnow-summary" dir="auto" lang="en">
        {item.summary}
      </p>
      {item.note && (
        <p className="tv-note" dir="auto">
          <b>{t(c.myTake)}:</b> {item.note}
        </p>
      )}
      <Tags item={item} />
    </article>
  );
}

function Empty() {
  const { t } = useLocale();
  return (
    <div className="wempty">
      <span className="wempty-screen" aria-hidden>
        <i />
      </span>
      <p>{t(c.empty)}</p>
      <p className="wempty-hint">{t(c.emptyHint)}</p>
    </div>
  );
}

/** This week / last week: the player, then the rest of that week. */
function WeekView({ week }: { week: string }) {
  const { t, locale } = useLocale();
  const items = useMemo(() => watching.filter((w) => w.week === week), [week]);
  const [current, setCurrent] = useState(0);
  const item = items[current];
  const rest = items.map((w, i) => ({ w, i })).filter(({ i }) => i !== current);

  return (
    <>
      <p className="watching-week">
        <span>
          {t(c.weekOf)} {formatDate(week, locale, { day: "numeric", month: "long" })}
        </span>
        {items.length > 0 && (
          <span>
            {items.length} {t(c.videos)} · {totalTime(items)}
          </span>
        )}
      </p>
      {!item ? (
        <Empty />
      ) : (
        <>
          <NowPlaying key={item.id} item={item} />
          {rest.length > 0 && (
            <>
              <p className="sub-title">{t(c.also)}</p>
              <ol className="queue">
                {rest.map(({ w, i }) => (
                  <li key={w.id}>
                    <button type="button" className="queue-row" onClick={() => setCurrent(i)}>
                      <span className="queue-thumb">
                        <img src={thumb(w.id)} alt="" loading="lazy" />
                      </span>
                      <span className="queue-text">
                        <span className="queue-title" dir="auto">
                          {w.title}
                        </span>
                        <span className="queue-sub" dir="auto">
                          {t(kinds[w.kind])} · {w.length}
                        </span>
                      </span>
                    </button>
                  </li>
                ))}
              </ol>
            </>
          )}
        </>
      )}
    </>
  );
}

function ArchivePlay({ item }: { item: WatchItem }) {
  const { t } = useLocale();
  const [playing, setPlaying] = useState(false);
  return playing ? (
    <Player item={item} />
  ) : (
    <button type="button" className="link-btn wplay-link" onClick={() => setPlaying(true)}>
      ▶ {t(c.playHere)}
    </button>
  );
}

/** Everything, grouped by week, filterable by topic. Each row opens to its summary. */
function Archive() {
  const { t, locale } = useLocale();
  const [topic, setTopic] = useState<string | null>(null);
  const [open, setOpen] = useState<string | null>(null);

  const topics = useMemo(() => {
    const counts = new Map<string, number>();
    for (const w of watching) for (const x of w.topics) counts.set(x, (counts.get(x) ?? 0) + 1);
    return [...counts.entries()].sort((a, b) => b[1] - a[1]);
  }, []);
  const shown = topic ? watching.filter((w) => w.topics.includes(topic)) : watching;
  const weeks = [...new Set(shown.map((w) => w.week))].sort().reverse();

  return (
    <div className="archive">
      <p className="watching-week">
        <span>
          {watching.length} {t(c.videos)} · {totalTime(watching)}
        </span>
        <span>
          {topics.length} {t(c.topics)}
        </span>
      </p>
      <div className="archive-topics" role="group">
        <button type="button" aria-pressed={topic === null} onClick={() => setTopic(null)}>
          {t(c.all)}
        </button>
        {topics.map(([x]) => (
          <button key={x} type="button" aria-pressed={topic === x} onClick={() => setTopic(topic === x ? null : x)}>
            {x}
          </button>
        ))}
      </div>

      {weeks.map((wk) => (
        <section key={wk} className="archive-week">
          <p className="archive-week-label">
            {t(c.weekOf)} {formatDate(wk, locale, { day: "numeric", month: "long", year: "numeric" })}
          </p>
          <ol className="archive-list">
            {shown
              .filter((w) => w.week === wk)
              .map((w) => {
                const isOpen = open === w.id;
                return (
                  <li key={w.id} className="arch" data-open={isOpen}>
                    <button type="button" className="arch-row" aria-expanded={isOpen} onClick={() => setOpen(isOpen ? null : w.id)}>
                      <span className="queue-thumb">
                        <img src={thumb(w.id)} alt="" loading="lazy" />
                      </span>
                      <span className="queue-text">
                        <span className="queue-title" dir="auto">
                          {w.title}
                        </span>
                        <span className="queue-sub" dir="auto">
                          {t(kinds[w.kind])} · {w.length}
                        </span>
                      </span>
                      <span className="arch-toggle" aria-hidden>
                        ›
                      </span>
                    </button>
                    {isOpen && (
                      <div className="arch-detail">
                        <ArchivePlay item={w} />
                        <p className="tv-summary" dir="auto" lang="en">
                          {w.summary}
                        </p>
                        {w.note && (
                          <p className="tv-note" dir="auto">
                            <b>{t(c.myTake)}:</b> {w.note}
                          </p>
                        )}
                        <Tags item={w} />
                      </div>
                    )}
                  </li>
                );
              })}
          </ol>
        </section>
      ))}
    </div>
  );
}

type Tab = "this" | "last" | "archive";

export function Watching() {
  const { t } = useLocale();
  const [tab, setTab] = useState<Tab>("this");
  const last = weekBefore(thisWeek);
  const tabs: [Tab, L][] = [
    ["this", c.thisWeek],
    ["last", c.lastWeek],
    ["archive", c.archive],
  ];

  return (
    <div className="watching">
      <div className="watch-tabs" role="tablist">
        {tabs.map(([key, label]) => (
          <button key={key} type="button" role="tab" aria-selected={tab === key} onClick={() => setTab(key)}>
            {t(label)}
          </button>
        ))}
      </div>
      <div key={tab} className="watch-view">
        {tab === "this" && <WeekView week={thisWeek} />}
        {tab === "last" && <WeekView week={last} />}
        {tab === "archive" && <Archive />}
      </div>
    </div>
  );
}
