"use client";

import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { useLocale } from "../locale";
import type { L } from "../i18n";

/**
 * Sawir — "picture" in Somali. A small drawing toy, after benji.org/drawesome.
 * Strokes are kept as data, so they redraw sharply on resize and on theme change.
 */

type Tool = "pencil" | "pen" | "marker" | "highlighter" | "brush" | "fountain" | "eraser";
type Pt = { x: number; y: number; w: number };
type Stroke = { tool: Tool; color: string; points: Pt[] };

const TOOLS: Tool[] = ["pencil", "pen", "marker", "highlighter", "brush", "fountain", "eraser"];

const COLORS = ["ink", "#3a7bd5", "#e5484d", "#30a46c", "#f5b40a", "#8e4ec6", "#f76b15"];

const SPEC: Record<Tool, { alpha: number; constant: boolean; cap: CanvasLineCap }> = {
  pencil: { alpha: 0.82, constant: true, cap: "round" },
  pen: { alpha: 1, constant: false, cap: "round" },
  marker: { alpha: 1, constant: true, cap: "round" },
  highlighter: { alpha: 0.35, constant: true, cap: "butt" },
  brush: { alpha: 0.95, constant: false, cap: "round" },
  fountain: { alpha: 1, constant: false, cap: "round" },
  eraser: { alpha: 1, constant: true, cap: "round" },
};

const clamp = (v: number, a: number, b: number) => Math.min(b, Math.max(a, v));

/** How wide the line is at this point, for this tool. v = speed in px/ms, angle in radians. */
function widthFor(tool: Tool, size: number, v: number, angle: number, pressure: number) {
  const p = pressure > 0 && pressure !== 0.5 ? 0.5 + pressure : 1; // real pressure only from pens
  switch (tool) {
    case "pencil":
      return size * 0.55 * p;
    case "pen":
      return size * clamp(1.25 - v * 0.35, 0.35, 1.25) * p;
    case "marker":
      return size * 1.8;
    case "highlighter":
      return size * 4.5;
    case "brush":
      return size * 2.2 * clamp(1.5 - v * 0.45, 0.25, 1.5) * p;
    case "fountain":
      return size * (0.25 + 1.35 * Math.abs(Math.sin(angle - Math.PI / 4)));
    case "eraser":
      return size * 4;
  }
}

const t_ = {
  title: { en: "Sawir", so: "Sawir", ar: "صَوِير" },
  sub: {
    en: "Sawir means picture in Somali.",
    so: "Ciyaar yar oo sawir ah.",
    ar: "«صَوِير» تعني صورة بالصومالية.",
  },

  back: { en: "Back", so: "Dib u noqo", ar: "رجوع" },
  undo: { en: "Undo", so: "Ka noqo", ar: "تراجع" },
  redo: { en: "Redo", so: "Soo celi", ar: "إعادة" },
  clear: { en: "Clear", so: "Tirtir dhammaan", ar: "مسح الكل" },
  save: { en: "Download PNG", so: "Soo deji PNG", ar: "تنزيل PNG" },
  size: { en: "Size", so: "Cabbir", ar: "الحجم" },
  color: { en: "Colour", so: "Midab", ar: "اللون" },
  fold: { en: "Fold toolbar", so: "Laab", ar: "طيّ الشريط" },
  empty: {
    en: "Draw anywhere. Pick a pen below, or press 1–7.",
    so: "Meel kasta ku sawir. Hoos ka dooro qalin, ama riix 1–7.",
    ar: "ارسم في أي مكان. اختر قلماً من الأسفل، أو اضغط 1–7.",
  },
  names: {
    pencil: { en: "Pencil", so: "Qalin qori", ar: "قلم رصاص" },
    pen: { en: "Pen", so: "Qalin", ar: "قلم" },
    marker: { en: "Marker", so: "Qalin calaamadeed", ar: "قلم عريض" },
    highlighter: { en: "Highlighter", so: "Iftiimiye", ar: "قلم تظليل" },
    brush: { en: "Brush", so: "Burush", ar: "فرشاة" },
    fountain: { en: "Fountain pen", so: "Qalin khad", ar: "قلم حبر" },
    eraser: { en: "Eraser", so: "Tirtire", ar: "ممحاة" },
  } satisfies Record<Tool, L>,
};

const STORE = "sawir:v1";

/* ——— little pen illustrations for the toolbar ——— */

function PenArt({ tool, color }: { tool: Tool; color: string }) {
  const tip = tool === "eraser" ? "#f2b8c0" : color;
  const body = "var(--pen-body)";
  const line = "var(--pen-line)";
  switch (tool) {
    case "pencil":
      return (
        <svg viewBox="0 0 20 56" aria-hidden>
          <path d="M5 18h10v38H5z" fill="#f3c94d" stroke={line} />
          <path d="M5 18 10 4l5 14z" fill="#e8c9a0" stroke={line} />
          <path d="M8.3 9 10 4l1.7 5z" fill={tip} />
        </svg>
      );
    case "pen":
      return (
        <svg viewBox="0 0 20 56" aria-hidden>
          <rect x="6" y="14" width="8" height="42" rx="2" fill={body} stroke={line} />
          <path d="M6.5 14 10 3l3.5 11z" fill={body} stroke={line} />
          <circle cx="10" cy="4" r="1.6" fill={tip} />
          <rect x="6" y="30" width="8" height="3" fill={tip} opacity=".8" />
        </svg>
      );
    case "marker":
      return (
        <svg viewBox="0 0 20 56" aria-hidden>
          <rect x="3" y="16" width="14" height="40" rx="3" fill={body} stroke={line} />
          <path d="M5 16l2-8h6l2 8z" fill={body} stroke={line} />
          <rect x="7.5" y="3" width="5" height="6" rx="1.5" fill={tip} />
          <rect x="3" y="26" width="14" height="5" fill={tip} opacity=".85" />
        </svg>
      );
    case "highlighter":
      return (
        <svg viewBox="0 0 20 56" aria-hidden>
          <rect x="2.5" y="18" width="15" height="38" rx="3" fill={tip} opacity=".85" stroke={line} />
          <path d="M5 18l1.5-9h7l1.5 9z" fill={body} stroke={line} />
          <path d="M6.5 9 7 4h7l-.5 5z" fill={tip} />
        </svg>
      );
    case "brush":
      return (
        <svg viewBox="0 0 20 56" aria-hidden>
          <rect x="7.5" y="20" width="5" height="36" rx="2.5" fill="#c79a66" stroke={line} />
          <rect x="6.5" y="14" width="7" height="7" fill="#b9bcc2" stroke={line} />
          <path d="M6.5 14C6.5 8 8 4 10 2c2 2 3.5 6 3.5 12z" fill={tip} />
        </svg>
      );
    case "fountain":
      return (
        <svg viewBox="0 0 20 56" aria-hidden>
          <rect x="5" y="18" width="10" height="38" rx="3" fill="#1f2a44" stroke={line} />
          <rect x="5" y="22" width="10" height="2" fill="#d4af37" />
          <path d="M6.5 18 10 3l3.5 15z" fill="#d4af37" stroke={line} />
          <path d="M10 5v9" stroke="#1f2a44" strokeWidth=".8" />
          <circle cx="10" cy="4" r="1.2" fill={tip} />
        </svg>
      );
    case "eraser":
      return (
        <svg viewBox="0 0 20 56" aria-hidden>
          <rect x="3" y="10" width="14" height="46" rx="3" fill={body} stroke={line} />
          <rect x="3" y="4" width="14" height="12" rx="3" fill={tip} stroke={line} />
        </svg>
      );
  }
}

/* ——— the canvas ——— */

export function Sawir() {
  const { t } = useLocale();
  const wrap = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const base = useRef<HTMLCanvasElement | null>(null); // committed strokes
  const scratch = useRef<HTMLCanvasElement | null>(null); // one stroke at a time
  const strokes = useRef<Stroke[]>([]);
  const redo = useRef<Stroke[]>([]);
  const live = useRef<Stroke | null>(null);
  const last = useRef<{ x: number; y: number; t: number; v: number } | null>(null);
  const shift = useRef(false);
  const frame = useRef(0);

  const [tool, setTool] = useState<Tool>("pen");
  const [color, setColor] = useState("ink");
  const [size, setSize] = useState(4);
  const [view, setView] = useState<"tools" | "colors" | "size">("tools");
  const [folded, setFolded] = useState(false);
  const [counts, setCounts] = useState({ undo: 0, redo: 0 });

  const resolve = useCallback((c: string) => {
    if (c !== "ink") return c;
    return getComputedStyle(document.documentElement).getPropertyValue("--ink").trim() || "#1b1a17";
  }, []);

  const isDark = () => false; // the site is always light

  /** Draw one stroke onto ctx, via the scratch canvas so alpha and erasing stay clean. */
  const paint = useCallback(
    (ctx: CanvasRenderingContext2D, s: Stroke) => {
      const sc = scratch.current;
      if (!sc || !sc.width || !sc.height || s.points.length === 0) return;
      const sx = sc.getContext("2d");
      if (!sx) return;
      const dpr = window.devicePixelRatio || 1;
      sx.setTransform(1, 0, 0, 1, 0, 0);
      sx.clearRect(0, 0, sc.width, sc.height);
      sx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const spec = SPEC[s.tool];
      const col = s.tool === "eraser" ? "#000" : resolve(s.color);
      sx.strokeStyle = col;
      sx.fillStyle = col;
      sx.lineCap = spec.cap;
      sx.lineJoin = "round";
      const pts = s.points;
      const first = pts[0]!;
      if (pts.length === 1) {
        sx.beginPath();
        sx.arc(first.x, first.y, first.w / 2, 0, Math.PI * 2);
        sx.fill();
      } else if (spec.constant) {
        sx.lineWidth = first.w;
        sx.beginPath();
        sx.moveTo(first.x, first.y);
        for (let i = 1; i < pts.length - 1; i++) {
          const a = pts[i]!;
          const b = pts[i + 1]!;
          sx.quadraticCurveTo(a.x, a.y, (a.x + b.x) / 2, (a.y + b.y) / 2);
        }
        const end = pts[pts.length - 1]!;
        sx.lineTo(end.x, end.y);
        sx.stroke();
      } else {
        let from = { x: first.x, y: first.y };
        for (let i = 1; i < pts.length; i++) {
          const a = pts[i - 1]!;
          const b = pts[i]!;
          const mid = i === pts.length - 1 ? { x: b.x, y: b.y } : { x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 };
          sx.lineWidth = (a.w + b.w) / 2;
          sx.beginPath();
          sx.moveTo(from.x, from.y);
          sx.quadraticCurveTo(a.x, a.y, mid.x, mid.y);
          sx.stroke();
          from = mid;
        }
      }
      ctx.save();
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.globalAlpha = spec.alpha;
      ctx.globalCompositeOperation =
        s.tool === "eraser" ? "destination-out" : s.tool === "highlighter" && !isDark() ? "multiply" : "source-over";
      ctx.drawImage(sc, 0, 0);
      ctx.restore();
    },
    [resolve],
  );

  /** Show base + the stroke being drawn. */
  const present = useCallback(() => {
    const c = canvas.current;
    const b = base.current;
    if (!c || !b || !b.width || !b.height) return;
    const ctx = c.getContext("2d");
    if (!ctx) return;
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.clearRect(0, 0, c.width, c.height);
    ctx.drawImage(b, 0, 0);
    if (live.current) paint(ctx, live.current);
  }, [paint]);

  /** Rebuild the committed layer from data. */
  const rebuild = useCallback(() => {
    const b = base.current;
    const bx = b?.getContext("2d");
    if (!b || !bx) return;
    bx.setTransform(1, 0, 0, 1, 0, 0);
    bx.clearRect(0, 0, b.width, b.height);
    for (const s of strokes.current) paint(bx, s);
    present();
  }, [paint, present]);

  const sync = useCallback(() => {
    setCounts({ undo: strokes.current.length, redo: redo.current.length });
    try {
      localStorage.setItem(STORE, JSON.stringify(strokes.current.slice(-400)));
    } catch {
      /* storage full or blocked — drawing still works */
    }
  }, []);

  // Size canvases to the container, crisp on retina.
  useEffect(() => {
    const el = wrap.current;
    const c = canvas.current;
    if (!el || !c) return;
    base.current = document.createElement("canvas");
    scratch.current = document.createElement("canvas");
    try {
      const saved = localStorage.getItem(STORE);
      if (saved) strokes.current = JSON.parse(saved) as Stroke[];
    } catch {
      /* ignore */
    }
    const fit = () => {
      const dpr = window.devicePixelRatio || 1;
      const { width, height } = el.getBoundingClientRect();
      for (const cv of [c, base.current!, scratch.current!]) {
        cv.width = Math.round(width * dpr);
        cv.height = Math.round(height * dpr);
      }
      c.style.width = `${width}px`;
      c.style.height = `${height}px`;
      rebuild();
    };
    fit();
    setCounts({ undo: strokes.current.length, redo: 0 });
    const ro = new ResizeObserver(fit);
    ro.observe(el);
    const mq = window.matchMedia("(prefers-color-scheme: dark)");
    mq.addEventListener("change", rebuild);
    return () => {
      ro.disconnect();
      mq.removeEventListener("change", rebuild);
    };
  }, [rebuild]);

  const undo = useCallback(() => {
    const s = strokes.current.pop();
    if (!s) return;
    redo.current.push(s);
    rebuild();
    sync();
  }, [rebuild, sync]);

  const redoFn = useCallback(() => {
    const s = redo.current.pop();
    if (!s) return;
    strokes.current.push(s);
    rebuild();
    sync();
  }, [rebuild, sync]);

  const cleared = useRef<Stroke[] | null>(null);
  const [showUndoClear, setShowUndoClear] = useState(false);
  const clear = useCallback(() => {
    if (!strokes.current.length) return;
    cleared.current = strokes.current;
    redo.current = [];
    strokes.current = [];
    rebuild();
    sync();
    setShowUndoClear(true);
    window.setTimeout(() => setShowUndoClear(false), 6000);
  }, [rebuild, sync]);
  const undoClear = useCallback(() => {
    if (!cleared.current) return;
    strokes.current = cleared.current;
    cleared.current = null;
    rebuild();
    sync();
    setShowUndoClear(false);
  }, [rebuild, sync]);

  const download = useCallback(() => {
    const b = base.current;
    if (!b) return;
    const out = document.createElement("canvas");
    out.width = b.width;
    out.height = b.height;
    const ox = out.getContext("2d");
    if (!ox) return;
    ox.fillStyle = getComputedStyle(document.documentElement).getPropertyValue("--bg").trim() || "#ffffff";
    ox.fillRect(0, 0, out.width, out.height);
    ox.drawImage(b, 0, 0);
    const a = document.createElement("a");
    a.download = `sawir-${new Date().toISOString().slice(0, 10)}.png`;
    a.href = out.toDataURL("image/png");
    a.click();
  }, []);

  // Keyboard: 1–7 tools, E eraser, [ ] size, ⌘Z / ⇧⌘Z, Shift = straight lines.
  useEffect(() => {
    const down = (e: KeyboardEvent) => {
      shift.current = e.shiftKey;
      if ((e.target as HTMLElement)?.closest("input, textarea")) return;
      const mod = e.metaKey || e.ctrlKey;
      if (mod && e.key.toLowerCase() === "z") {
        e.preventDefault();
        if (e.shiftKey) redoFn();
        else undo();
        return;
      }
      if (mod) return;
      const n = Number(e.key);
      if (n >= 1 && n <= TOOLS.length) setTool(TOOLS[n - 1]!);
      else if (e.key === "e") setTool("eraser");
      else if (e.key === "[") setSize((s) => clamp(s - 1, 1, 16));
      else if (e.key === "]") setSize((s) => clamp(s + 1, 1, 16));
    };
    const up = (e: KeyboardEvent) => (shift.current = e.shiftKey);
    window.addEventListener("keydown", down);
    window.addEventListener("keyup", up);
    return () => {
      window.removeEventListener("keydown", down);
      window.removeEventListener("keyup", up);
    };
  }, [undo, redoFn]);

  function point(e: React.PointerEvent) {
    const r = canvas.current!.getBoundingClientRect();
    return { x: e.clientX - r.left, y: e.clientY - r.top };
  }

  function onDown(e: React.PointerEvent) {
    if (e.button !== 0) return;
    (e.target as HTMLElement).setPointerCapture(e.pointerId);
    const p = point(e);
    last.current = { ...p, t: performance.now(), v: 0 };
    live.current = { tool, color, points: [{ ...p, w: widthFor(tool, size, 0, 0, e.pressure) }] };
    setView("tools");
    present();
  }

  function onMove(e: React.PointerEvent) {
    const s = live.current;
    const prev = last.current;
    if (!s || !prev) return;
    const events = "getCoalescedEvents" in e.nativeEvent ? e.nativeEvent.getCoalescedEvents() : [];
    const list = events.length ? events : [e.nativeEvent];
    const r = canvas.current!.getBoundingClientRect();
    const start = s.points[0]!;
    for (const ev of list) {
      let x = ev.clientX - r.left;
      let y = ev.clientY - r.top;
      if (shift.current) {
        // Lock to the main direction of travel.
        if (Math.abs(x - start.x) > Math.abs(y - start.y)) y = start.y;
        else x = start.x;
      }
      const dx = x - prev.x;
      const dy = y - prev.y;
      const dist = Math.hypot(dx, dy);
      if (dist < 1.2) continue;
      const now = ev.timeStamp || performance.now();
      const dt = Math.max(1, now - prev.t);
      const v = prev.v * 0.7 + (dist / dt) * 0.3; // smoothed speed
      s.points.push({ x, y, w: widthFor(s.tool, size, v, Math.atan2(dy, dx), ev.pressure) });
      prev.x = x;
      prev.y = y;
      prev.t = now;
      prev.v = v;
    }
    cancelAnimationFrame(frame.current);
    frame.current = requestAnimationFrame(present);
  }

  function onUp() {
    const s = live.current;
    if (!s) return;
    live.current = null;
    last.current = null;
    strokes.current.push(s);
    redo.current = [];
    const bx = base.current?.getContext("2d");
    if (bx) paint(bx, s);
    present();
    sync();
  }

  const shown = color === "ink" ? "var(--ink)" : color;

  return (
    <div className="sawir">
      <div className="sawir-top">
        <Link href="/" className="back">
          <span className="back-arrow" aria-hidden>
            ←
          </span>
          {t(t_.back)}
        </Link>
        <div className="sawir-title">
          <span>{t(t_.title)}</span>
          <span className="sawir-sub">{t(t_.sub)}</span>
        </div>
        <div className="sawir-actions">
          <button type="button" className="icon-btn" onClick={undo} disabled={!counts.undo} aria-label={t(t_.undo)} data-tip={`${t(t_.undo)} ⌘Z`}>
            <svg viewBox="0 0 16 16" aria-hidden>
              <path d="M5.5 4 2.5 7l3 3M3 7h6.5a3.5 3.5 0 0 1 0 7H7" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
          <button type="button" className="icon-btn" onClick={redoFn} disabled={!counts.redo} aria-label={t(t_.redo)} data-tip={`${t(t_.redo)} ⇧⌘Z`}>
            <svg viewBox="0 0 16 16" aria-hidden>
              <path d="M10.5 4l3 3-3 3M13 7H6.5a3.5 3.5 0 0 0 0 7H9" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
          <button type="button" className="icon-btn" onClick={clear} disabled={!counts.undo} aria-label={t(t_.clear)} data-tip={t(t_.clear)}>
            <svg viewBox="0 0 16 16" aria-hidden>
              <path d="M3 4.5h10M6.5 4.5V3h3v1.5M4.5 4.5l.6 8.5h5.8l.6-8.5" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
          <button type="button" className="icon-btn" onClick={download} disabled={!counts.undo} aria-label={t(t_.save)} data-tip={t(t_.save)}>
            <svg viewBox="0 0 16 16" aria-hidden>
              <path d="M8 2v8.5M4.5 7.25 8 10.75l3.5-3.5M2.75 13.5h10.5" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
        </div>
      </div>

      <div className="sawir-paper" ref={wrap}>
        <canvas
          ref={canvas}
          className="sawir-canvas"
          data-tool={tool}
          onPointerDown={onDown}
          onPointerMove={onMove}
          onPointerUp={onUp}
          onPointerCancel={onUp}
        />
        {counts.undo === 0 && (
          <p className="sawir-empty" aria-hidden>
            {t(t_.empty)}
          </p>
        )}
      </div>

      {showUndoClear && (
        <div className="sawir-toast" role="status">
          {t(t_.clear)} ·{" "}
          <button type="button" onClick={undoClear}>
            {t(t_.undo)}
          </button>
        </div>
      )}
      <div className="bar-wrap">
        {folded ? (
          <button type="button" className="bar-disc" onClick={() => setFolded(false)} aria-label={t(t_.fold)}>
            <span style={{ background: shown }} />
          </button>
        ) : (
          <div className="bar-tools" data-view={view} style={{ "--pen": shown } as React.CSSProperties}>
            <div className="bar-view bar-view-tools" aria-hidden={view !== "tools"} inert={view !== "tools"}>
              {TOOLS.map((k, i) => (
                <button
                  key={k}
                  type="button"
                  className="pen"
                  aria-pressed={tool === k}
                  aria-label={`${t(t_.names[k])} (${k === "eraser" ? "E" : i + 1})`}
                  data-tip={t(t_.names[k])}
                  onClick={() => setTool(k)}
                >
                  <PenArt tool={k} color={shown} />
                </button>
              ))}
              <span className="bar-sep" />
              <button type="button" className="swatch-btn" onClick={() => setView("colors")} aria-label={t(t_.color)} data-tip={t(t_.color)}>
                <span style={{ background: shown }} />
              </button>
              <button type="button" className="size-btn" onClick={() => setView("size")} aria-label={t(t_.size)} data-tip={t(t_.size)}>
                <span style={{ width: 4 + size, height: 4 + size }} />
              </button>
              <button type="button" className="fold-btn" onClick={() => setFolded(true)} aria-label={t(t_.fold)}>
                <svg viewBox="0 0 16 16" aria-hidden>
                  <path d="M4 6l4 4 4-4" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </button>
            </div>

            <div className="bar-view bar-view-colors" aria-hidden={view !== "colors"} inert={view !== "colors"}>
              {COLORS.map((c) => (
                <button
                  key={c}
                  type="button"
                  className="swatch"
                  aria-pressed={color === c}
                  aria-label={c === "ink" ? "Ink" : c}
                  style={{ background: c === "ink" ? "var(--ink)" : c }}
                  onClick={() => {
                    setColor(c);
                    if (tool === "eraser") setTool("pen");
                    setView("tools");
                  }}
                />
              ))}
            </div>

            <div className="bar-view bar-view-size" aria-hidden={view !== "size"} inert={view !== "size"}>
              <span className="size-preview">
                <span style={{ width: widthFor(tool, size, 0.5, Math.PI / 2, 0), height: widthFor(tool, size, 0.5, Math.PI / 2, 0), background: shown }} />
              </span>
              <input
                type="range"
                min={1}
                max={16}
                value={size}
                onChange={(e) => setSize(Number(e.target.value))}
                aria-label={t(t_.size)}
                className="size-range"
              />
              <button type="button" className="done-btn" onClick={() => setView("tools")}>
                ✓
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
