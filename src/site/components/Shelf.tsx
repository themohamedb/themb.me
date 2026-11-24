"use client";

import { useLayoutEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { shelf, type Book } from "@/content/site/shelf";
import { useLocale } from "../locale";
import { ui } from "../i18n";

/**
 * A shelf of 3D hardcovers, after mint-playground's "Complete Shelf".
 * Every book is a CSS box: spine, two covers, top and fore-edge.
 * Click one and it flies off the shelf, turning to show its cover.
 * The one you were holding flies back into its gap.
 */

const SHELF_H = 180; // tallest spine on the shelf, px
const BIG_H = 200; // height of the book in the inspector, px
const DEPTH = 0.68; // cover width as a share of height
const REST = { x: -8, y: -58 }; // how the inspector holds a book

const hint = { en: "Drag to turn", so: "Jiid si aad u rogto", ar: "اسحب للتدوير" };
const pagesLabel = { en: "pages", so: "bog", ar: "صفحة" };

const bigWidth = (b: Book) => Math.max(14, Math.round(b.w * (BIG_H / SHELF_H / b.h)));

function Box({ book, height, className }: { book: Book; height: number; className?: string }) {
  const h = Math.round(height);
  const d = Math.round(h * (book.ratio ?? DEPTH));
  const w = Math.max(14, Math.round(book.w * (height / SHELF_H / book.h)));
  const style = {
    "--bw": `${w}px`,
    "--bh": `${h}px`,
    "--bd": `${d}px`,
    "--h": book.hue,
  } as React.CSSProperties;
  return (
    <span className={`b3 ${book.light ? "b3-light" : ""} ${className ?? ""}`} style={style} aria-hidden>
      <span className="b3-face b3-spine">
        <span className="b3-spine-title" dir="ltr">
          {book.spine ?? book.title}
        </span>
        <span className="b3-spine-mark" />
      </span>
      {book.img ? (
        <span className="b3-face b3-cover b3-cover-img" style={{ "--img": `url(${book.img})` } as React.CSSProperties} />
      ) : (
        <span className={`b3-face b3-cover cover-${book.cover}`}>
          <span className="b3-cover-title">{book.title}</span>
          <span className="b3-cover-author">{book.author}</span>
        </span>
      )}
      <span className="b3-face b3-back" />
      <span className="b3-face b3-fore" />
      <span className="b3-face b3-top" />
      <span className="b3-face b3-bottom" />
    </span>
  );
}

/* ——— the flight ——— */

type Pose = { cx: number; cy: number; s: number; rx: number; ry: number };
type Flight = { id: number; book: Book; from: Pose; to: Pose; back: boolean };

/** A copy of the book, fixed to the viewport, that animates from one pose to another. */
function Flyer({ f, onDone }: { f: Flight; onDone: (f: Flight) => void }) {
  const outer = useRef<HTMLDivElement>(null);
  const turn = useRef<HTMLDivElement>(null);
  const W = bigWidth(f.book);
  const H = BIG_H;

  useLayoutEffect(() => {
    const o = outer.current;
    const t = turn.current;
    if (!o || !t) return;
    const at = (p: Pose, lift = 0, grow = 1) =>
      `translate(${p.cx - W / 2}px, ${p.cy - H / 2 - lift}px) scale(${p.s * grow})`;
    const rot = (p: Pose) => `rotateX(${p.rx}deg) rotateY(${p.ry}deg)`;
    // Lift off the shelf first (or just before landing on the way back), then travel.
    const lifted = f.back ? f.to : f.from;
    const mid = f.back ? 0.72 : 0.28;
    const duration = f.back ? 720 : 900;
    const easing = "cubic-bezier(0.22, 0.9, 0.24, 1)";
    const a = o.animate(
      [
        { transform: at(f.from), offset: 0 },
        { transform: at(lifted, 46, 1.06), offset: mid },
        { transform: at(f.to), offset: 1 },
      ],
      { duration, easing, fill: "forwards" },
    );
    t.animate(
      [
        { transform: rot(f.from) },
        { transform: `rotateX(-6deg) rotateY(${f.back ? -18 : -14}deg)`, offset: mid },
        { transform: rot(f.to) },
      ],
      { duration, easing, fill: "forwards" },
    );
    a.onfinish = () => onDone(f);
    return () => a.cancel();
    // Each flight runs once.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div ref={outer} className="flyer" style={{ width: W, height: H }} aria-hidden>
      <div className="flyer-persp">
        <div ref={turn} className="flyer-turn">
          <Box book={f.book} height={BIG_H} />
        </div>
      </div>
    </div>
  );
}

/* ——— the inspector ——— */

function Inspector({
  book,
  rot,
  setRot,
  hidden,
  stageRef,
}: {
  book: Book;
  rot: { x: number; y: number };
  setRot: (r: { x: number; y: number }) => void;
  hidden: boolean;
  stageRef: React.RefObject<HTMLDivElement | null>;
}) {
  const [dragging, setDragging] = useState(false);
  const start = useRef<{ px: number; py: number; x: number; y: number } | null>(null);
  const end = () => {
    start.current = null;
    setDragging(false);
  };

  return (
    <div
      ref={stageRef}
      className="stage3d"
      tabIndex={0}
      role="img"
      aria-label={`${book.title}, ${book.author}. Use the arrow keys to turn it.`}
      onKeyDown={(e) => {
        const step = 15;
        if (e.key === "ArrowLeft") setRot({ ...rot, y: rot.y - step });
        else if (e.key === "ArrowRight") setRot({ ...rot, y: rot.y + step });
        else if (e.key === "ArrowUp") setRot({ ...rot, x: Math.max(-40, rot.x - step / 2) });
        else if (e.key === "ArrowDown") setRot({ ...rot, x: Math.min(30, rot.x + step / 2) });
        else return;
        e.preventDefault();
      }}
      data-dragging={dragging}
      data-hidden={hidden}
      onPointerDown={(e) => {
        (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
        start.current = { px: e.clientX, py: e.clientY, ...rot };
        setDragging(true);
      }}
      onPointerMove={(e) => {
        const s = start.current;
        if (!s) return;
        setRot({
          y: s.y + (e.clientX - s.px) * 0.6,
          x: Math.max(-40, Math.min(30, s.x - (e.clientY - s.py) * 0.4)),
        });
      }}
      onPointerUp={end}
      onPointerCancel={end}
    >
      <div className="stage3d-sway">
        <div className="stage3d-turn" style={{ transform: `rotateX(${rot.x}deg) rotateY(${rot.y}deg)` }}>
          <Box book={book} height={BIG_H} className="b3-big" />
        </div>
      </div>
      <span className="stage3d-shadow" aria-hidden />
    </div>
  );
}

/* ——— the shelf ——— */

let flightId = 0;

export function Shelf() {
  const { t } = useLocale();
  const [active, setActive] = useState(0);
  const [rot, setRot] = useState(REST);
  const [landing, setLanding] = useState(false); // a book is flying to the inspector
  const [returning, setReturning] = useState<number | null>(null); // a book is flying home
  const [flights, setFlights] = useState<Flight[]>([]);
  const slots = useRef<(HTMLButtonElement | null)[]>([]);
  const stage = useRef<HTMLDivElement>(null);
  const book = shelf[active];

  function centerOf(el: Element | null | undefined) {
    const r = el?.getBoundingClientRect();
    return r ? { cx: r.left + r.width / 2, cy: r.top + r.height / 2 } : null;
  }

  function choose(i: number) {
    if (i === active || landing) return;
    const next = shelf[i];
    const prev = shelf[active];
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const src = centerOf(slots.current[i]?.querySelector(".b3-spine"));
    const home = centerOf(slots.current[active]?.querySelector(".b3-spine"));
    const dst = centerOf(stage.current);
    if (reduce || !next || !prev || !src || !home || !dst) {
      setActive(i);
      setRot(REST);
      return;
    }
    const inspectorPose: Pose = { ...dst, s: 1, rx: rot.x, ry: rot.y };
    setFlights([
      {
        id: ++flightId,
        book: next,
        back: false,
        from: { ...src, s: (SHELF_H * next.h) / BIG_H, rx: 0, ry: 0 },
        to: { ...dst, s: 1, rx: REST.x, ry: REST.y },
      },
      {
        id: ++flightId,
        book: prev,
        back: true,
        from: inspectorPose,
        to: { ...home, s: (SHELF_H * prev.h) / BIG_H, rx: 0, ry: 0 },
      },
    ]);
    setReturning(active);
    setLanding(true);
    setActive(i);
    setRot(REST);
  }

  function landed(f: Flight) {
    if (f.back) setReturning(null);
    else setLanding(false);
    setFlights((all) => all.filter((x) => x.id !== f.id));
  }

  return (
    <div className="shelf">
      <div className="shelf-scene">
        <div className="shelf-row" role="listbox" aria-label={t(ui.shelf)}>
          {shelf.map((b, i) => (
            <button
              key={b.title}
              ref={(el) => {
                slots.current[i] = el;
              }}
              type="button"
              role="option"
              aria-selected={i === active}
              data-away={i === active || i === returning}
              aria-label={`${b.title}, ${b.author}`}
              className="shelf-slot"
              style={{ "--sw": `${b.w}px`, "--i": i } as React.CSSProperties}
              onClick={() => choose(i)}
            >
              <Box book={b} height={SHELF_H * b.h} />
            </button>
          ))}
        </div>
        <div className="ledge" aria-hidden />
      </div>

      {book && (
        <div className="book-detail">
          <Inspector book={book} rot={rot} setRot={setRot} hidden={landing} stageRef={stage} />
          <div className="book-text" key={book.title}>
            <p className="book-status">
              <span className="book-dot" data-reading={book.status === "reading"} />
              {book.status === "reading" ? t(ui.reading) : t(ui.read)}
            </p>
            <h3 className="book-title" dir="auto">
              {book.title}
            </h3>
            <p className="book-author" dir="auto">
              {book.author}
            </p>
            <p className="book-note" dir="auto">
              {t(book.note)}
            </p>
            <p className="book-facts">
              <span>{book.year}</span>
              <span>
                {book.pages} {t(pagesLabel)}
              </span>
              <span className="book-hint">↻ {t(hint)}</span>
            </p>
          </div>
        </div>
      )}

      {flights.length > 0 &&
        createPortal(
          <>
            {flights.map((f) => (
              <Flyer key={f.id} f={f} onDone={landed} />
            ))}
          </>,
          document.body,
        )}
    </div>
  );
}
