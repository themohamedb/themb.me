"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";

/* ——— stickers you can pick up and throw ——— */

/** Spring constants from Apple's response/damping pair (mass 1). */
function springK(response: number, damping: number) {
  return { k: (2 * Math.PI / response) ** 2, c: (4 * Math.PI * damping) / response };
}
const SETTLE = springK(0.45, 0.8); // thrown: a little bounce, because momentum preceded it
const LIFT = springK(0.25, 1); // pick up / put down: no overshoot
/** Where a flick would come to rest (Apple's projection, scroll-like deceleration). */
const project = (v: number, rate = 0.995) => ((v / 1000) * rate) / (1 - rate);

let topZ = 10;

/**
 * Wraps one sticker. The sticker tracks the pointer 1:1 from where it was grabbed,
 * leaves with the pointer's velocity, lands where that momentum projects (kept on
 * screen), and can be caught again mid-flight from wherever it is.
 */
function Sticker({ className, children }: { className: string; children: React.ReactNode }) {
  const el = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const node = el.current;
    if (!node) return;
    const s = { x: 0, y: 0, vx: 0, vy: 0, tx: 0, ty: 0, r: 0, vr: 0, tr: 0, sc: 1, vs: 0, ts: 1 };
    let frame = 0;
    let last = 0;
    let dragging = false;
    let grab = { px: 0, py: 0, x: 0, y: 0, t: 0, moved: 0 };
    let hist: { x: number; y: number; t: number }[] = [];

    const write = () => {
      node.style.setProperty("--dx", `${s.x.toFixed(2)}px`);
      node.style.setProperty("--dy", `${s.y.toFixed(2)}px`);
      node.style.setProperty("--dr", `${s.r.toFixed(2)}deg`);
      node.style.setProperty("--ds", s.sc.toFixed(4));
    };
    const axis = (p: number, v: number, t: number, sp: { k: number; c: number }, dt: number): [number, number] => {
      const a = -sp.k * (p - t) - sp.c * v;
      v += a * dt;
      return [p + v * dt, v];
    };
    const tick = (now: number) => {
      const dt = Math.min(0.032, (now - (last || now)) / 1000) || 1 / 60;
      last = now;
      if (!dragging) {
        [s.x, s.vx] = axis(s.x, s.vx, s.tx, SETTLE, dt);
        [s.y, s.vy] = axis(s.y, s.vy, s.ty, SETTLE, dt);
      }
      [s.r, s.vr] = axis(s.r, s.vr, s.tr, SETTLE, dt);
      [s.sc, s.vs] = axis(s.sc, s.vs, s.ts, LIFT, dt);
      write();
      const still =
        !dragging &&
        Math.abs(s.x - s.tx) + Math.abs(s.y - s.ty) < 0.1 &&
        Math.abs(s.vx) + Math.abs(s.vy) < 1 &&
        Math.abs(s.r - s.tr) < 0.01 &&
        Math.abs(s.sc - s.ts) < 0.0005 &&
        Math.abs(s.vs) + Math.abs(s.vr) < 0.01;
      frame = still ? 0 : requestAnimationFrame(tick);
      if (!frame) last = 0;
    };
    const run = () => {
      if (!frame) frame = requestAnimationFrame(tick);
    };

    const down = (e: PointerEvent) => {
      if (e.button !== 0) return;
      node.setPointerCapture(e.pointerId);
      dragging = true;
      grab = { px: e.clientX, py: e.clientY, x: s.x, y: s.y, t: performance.now(), moved: 0 };
      hist = [{ x: e.clientX, y: e.clientY, t: grab.t }];
      s.vx = s.vy = 0;
      s.ts = 1.06;
      node.style.zIndex = String(++topZ);
      node.dataset.lifted = "true";
      run();
    };
    const move = (e: PointerEvent) => {
      if (!dragging) return;
      const now = performance.now();
      const dx = e.clientX - grab.px;
      const dy = e.clientY - grab.py;
      grab.moved = Math.max(grab.moved, Math.hypot(dx, dy));
      s.x = grab.x + dx;
      s.y = grab.y + dy;
      hist.push({ x: e.clientX, y: e.clientY, t: now });
      while (hist.length > 2 && now - (hist[0]?.t ?? now) > 90) hist.shift();
      const h0 = hist[0] ?? { x: e.clientX, y: e.clientY, t: now };
      const vx = ((e.clientX - h0.x) / Math.max(16, now - h0.t)) * 1000;
      s.tr = Math.max(-10, Math.min(10, vx * 0.006)); // lean into the motion
      run();
    };
    const up = (e: PointerEvent) => {
      if (!dragging) return;
      dragging = false;
      node.dataset.lifted = "false";
      s.ts = 1;
      s.tr = 0;
      const now = performance.now();
      const h0 = hist[0] ?? { x: e.clientX, y: e.clientY, t: now };
      const span = Math.max(16, now - h0.t);
      s.vx = now - h0.t > 120 ? 0 : ((e.clientX - h0.x) / span) * 1000;
      s.vy = now - h0.t > 120 ? 0 : ((e.clientY - h0.y) / span) * 1000;

      // Land where the flick was heading, but keep the sticker's centre on screen.
      const box = node.getBoundingClientRect();
      const cx = box.left + box.width / 2 - s.x;
      const cy = box.top + box.height / 2 - s.y;
      const m = Math.min(box.width, box.height) * 0.4 + 12; // keep most of it on the sheet
      s.tx = Math.max(m - cx, Math.min(window.innerWidth - m - cx, s.x + project(s.vx)));
      s.ty = Math.max(m - cy, Math.min(window.innerHeight - m - cy, s.y + project(s.vy)));

      run();
    };

    node.addEventListener("pointerdown", down);
    node.addEventListener("pointermove", move);
    node.addEventListener("pointerup", up);
    node.addEventListener("pointercancel", up);
    return () => {
      cancelAnimationFrame(frame);
      node.removeEventListener("pointerdown", down);
      node.removeEventListener("pointermove", move);
      node.removeEventListener("pointerup", up);
      node.removeEventListener("pointercancel", up);
    };
  }, []);

  return (
    <div ref={el} className={`sticker ${className}`} aria-hidden>
      <div className="sticker-in">{children}</div>
    </div>
  );
}

/**
 * The lockup: a small "the" sitting on a big "mb" (Mohamed Bashir), one die-cut sticker.
 * Built as identical stacked copies so every border sits under every letter:
 *   cut   = cream die-cut border, both words
 *   glass = the empty part of "mb", dark
 *   fill  = butter poured into "mb" to just past halfway; the surface turns against
 *           the sticker so it stays level
 *   the   = "the" in solid caramel
 *   line  = thin keyline, both words
 */
function Wordmark() {
  const deck = (layer: string, show: "both" | "the" | "mb") => (
    <span className={`wm-deck wm-${layer}`} data-show={show}>
      <span className="wm-the">the</span>
      <span className="wm-mb">mb</span>
    </span>
  );
  return (
    <span className="wm" aria-hidden>
      {deck("cut", "both")}
      {deck("glass", "mb")}
      {deck("fill", "mb")}
      {deck("solid", "the")}
      {deck("line", "both")}
    </span>
  );
}

function Cursor() {
  return (
    <svg viewBox="0 0 64 64" className="st-svg" aria-hidden>
      <path
        d="M14 8 L52 30 L34 35 L25 53 Z"
        fill="#2a1c12"
        stroke="#fefae7"
        strokeWidth="7"
        strokeLinejoin="round"
        paintOrder="stroke"
      />
    </svg>
  );
}

function Star() {
  // A scalloped badge: 14 bumps around a circle.
  const bumps = 14;
  const pts: string[] = [];
  for (let i = 0; i <= bumps * 8; i++) {
    const a = (i / (bumps * 8)) * Math.PI * 2;
    const r = 27 + 2.6 * Math.cos(a * bumps);
    pts.push(`${(32 + r * Math.cos(a)).toFixed(2)},${(32 + r * Math.sin(a)).toFixed(2)}`);
  }
  return (
    <svg viewBox="0 0 64 64" className="st-svg" aria-hidden>
      <polygon points={pts.join(" ")} fill="#ffffa8" stroke="#fefae7" strokeWidth="5" strokeLinejoin="round" paintOrder="stroke" />
      <g stroke="#2a1c12" strokeWidth="4.2" strokeLinecap="round">
        <path d="M32 19 V45" />
        <path d="M20.7 25.5 L43.3 38.5" />
        <path d="M20.7 38.5 L43.3 25.5" />
      </g>
    </svg>
  );
}

/* What I do, as stickers. Brand colours, cream die-cut edge. */
const CREAM = "#fefae7";
const BUTTER = "#ffffa8";
const ESPRESSO = "#2a1c12";
const CARAMEL = "#c08a52";

/** Creative content. */
function Play() {
  return (
    <svg viewBox="0 0 64 64" className="st-svg" aria-hidden>
      <rect x="7" y="9" width="50" height="46" rx="15" fill={CARAMEL} stroke={CREAM} strokeWidth="6" paintOrder="stroke" />
      <path d="M27 22.5 L43.5 32 L27 41.5 Z" fill={CREAM} stroke={CREAM} strokeWidth="4" strokeLinejoin="round" />
    </svg>
  );
}

/** Design: the pen tool. */
function Pen() {
  return (
    <svg viewBox="0 0 64 64" className="st-svg" aria-hidden>
      <circle cx="32" cy="32" r="27" fill={BUTTER} stroke={CREAM} strokeWidth="6" paintOrder="stroke" />
      <path d="M32 13 L45 31 L37.5 47 H26.5 L19 31 Z" fill={ESPRESSO} stroke={ESPRESSO} strokeWidth="2" strokeLinejoin="round" />
      <path d="M32 18 V28" stroke={BUTTER} strokeWidth="2.6" strokeLinecap="round" />
      <circle cx="32" cy="31.5" r="3.2" fill={BUTTER} />
      <rect x="25" y="49" width="14" height="4" rx="2" fill={ESPRESSO} />
    </svg>
  );
}

/** Building: code. */
function Code() {
  return (
    <svg viewBox="0 0 64 40" className="st-svg" aria-hidden>
      <rect x="4" y="4" width="56" height="32" rx="16" fill={ESPRESSO} stroke={CREAM} strokeWidth="6" paintOrder="stroke" />
      <g fill="none" stroke={BUTTER} strokeWidth="3.6" strokeLinecap="round" strokeLinejoin="round">
        <path d="M23 13.5 L16.5 20 L23 26.5" />
        <path d="M35 12 L29 28" />
        <path d="M41 13.5 L47.5 20 L41 26.5" />
      </g>
    </svg>
  );
}

/** Products and tools: a phone with apps on it. */
function Phone() {
  return (
    <svg viewBox="0 0 44 64" className="st-svg" aria-hidden>
      <rect x="5" y="4" width="34" height="56" rx="10" fill={ESPRESSO} stroke={CREAM} strokeWidth="6" paintOrder="stroke" />
      <rect x="10" y="11" width="24" height="38" rx="4" fill={BUTTER} />
      <g fill={ESPRESSO}>
        <rect x="13.5" y="15" width="7" height="7" rx="2" />
        <rect x="23.5" y="15" width="7" height="7" rx="2" fill={CARAMEL} />
        <rect x="13.5" y="25" width="7" height="7" rx="2" fill={CARAMEL} />
        <rect x="23.5" y="25" width="7" height="7" rx="2" />
      </g>
      <rect x="17" y="53" width="10" height="2.6" rx="1.3" fill={CREAM} />
    </svg>
  );
}

export function Soon({ fonts }: { fonts: string }) {
  return (
    <main className={`moka ${fonts}`}>
      <h1 className="sr-only">themb, coming soon</h1>

      {/* The field: the brand's own asterisk and cursor, blown up and out of focus under grain. */}
      <div className="field" aria-hidden>
        <svg className="field-shape field-star" viewBox="0 0 100 100">
          <g fill="currentColor">
            <rect x="40" y="0" width="20" height="100" rx="3" />
            <rect x="40" y="0" width="20" height="100" rx="3" transform="rotate(60 50 50)" />
            <rect x="40" y="0" width="20" height="100" rx="3" transform="rotate(-60 50 50)" />
          </g>
        </svg>
        <svg className="field-shape field-cursor" viewBox="0 0 64 64">
          <path d="M14 8 L52 30 L34 35 L25 53 Z" fill="currentColor" />
        </svg>
        <span className="field-grain" />
      </div>

      <Sticker className="st-photo">
        <Image
          src="/soon/mb.png"
          alt=""
          width={890}
          height={770}
          priority
          draggable={false}
          sizes="(max-width: 700px) 66vw, 30vw"
        />
      </Sticker>
      <Sticker className="st-star">
        <Star />
      </Sticker>
      <Sticker className="st-wordmark">
        <Wordmark />
      </Sticker>
      <Sticker className="st-cursor">
        <Cursor />
      </Sticker>
      <Sticker className="st-play">
        <Play />
      </Sticker>
      <Sticker className="st-pen">
        <Pen />
      </Sticker>
      <Sticker className="st-code">
        <Code />
      </Sticker>
      <Sticker className="st-phone">
        <Phone />
      </Sticker>
    </main>
  );
}
