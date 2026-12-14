"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { useLocale } from "../locale";
import type { L } from "../i18n";

const c = {
  enter: { en: "Enter the code", so: "Geli koodhka", ar: "أدخل الرمز" },
  wrong: { en: "Not quite. Try again.", so: "Ma saxna. Isku day mar kale.", ar: "ليس صحيحاً. حاول مجدداً." },
  offline: {
    en: "Couldn't check the code. Check your connection and try again.",
    so: "Koodhka lama hubin karin. Hubi internetkaaga oo isku day mar kale.",
    ar: "تعذّر التحقق من الرمز. تحقّق من اتصالك وحاول مجدداً.",
  },
  welcome: { en: "Welcome in.", so: "Soo dhawoow.", ar: "أهلاً بك." },
  cancel: { en: "Cancel", so: "Ka noqo", ar: "إلغاء" },
} satisfies Record<string, L>;

type State = "open" | "checking" | "wrong" | "offline" | "ok";

/** Four code boxes. Shown only after the wordmark is tapped. */
function PreviewLock({ onClose }: { onClose: () => void }) {
  const { t } = useLocale();
  const [state, setState] = useState<State>("open");
  const [code, setCode] = useState("");
  const input = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (state === "open" || state === "wrong" || state === "offline") input.current?.focus();
  }, [state]);

  async function check(value: string) {
    setState("checking");
    try {
      const res = await fetch("/api/preview", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ code: value }),
      });
      if (res.ok) {
        setState("ok");
        window.setTimeout(() => window.location.assign("/"), 700);
        return;
      }
      setState(res.status === 401 ? "wrong" : "offline");
    } catch {
      setState("offline");
    }
    setCode("");
  }

  function onChange(v: string) {
    const digits = v.replace(/\D/g, "").slice(0, 4);
    setCode(digits);
    if (state === "wrong" || state === "offline") setState("open");
    if (digits.length === 4) void check(digits);
  }

  return (
    <div className="lock" data-state={state}>
      <p className="lock-label" aria-live="polite">
        {state === "wrong" ? t(c.wrong) : state === "offline" ? t(c.offline) : state === "ok" ? t(c.welcome) : t(c.enter)}
      </p>
      <label className="pin" dir="ltr" onClick={() => input.current?.focus()}>
        {[0, 1, 2, 3].map((i) => (
          <span key={i} className="pin-box" data-filled={i < code.length} data-current={i === code.length && state !== "ok"}>
            {i < code.length ? "•" : ""}
          </span>
        ))}
        <input
          ref={input}
          className="pin-input"
          value={code}
          onChange={(e) => onChange(e.target.value)}
          inputMode="numeric"
          autoComplete="one-time-code"
          maxLength={4}
          aria-label={t(c.enter)}
          disabled={state === "checking" || state === "ok"}
          onKeyDown={(e) => e.key === "Escape" && onClose()}
        />
      </label>
      {state !== "ok" && (
        <button type="button" className="lock-cancel" onClick={onClose}>
          {t(c.cancel)}
        </button>
      )}
    </div>
  );
}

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
 * A press that barely moves counts as a tap.
 */
function Sticker({
  className,
  label,
  onTap,
  children,
}: {
  className: string;
  label?: string;
  onTap?: () => void;
  children: React.ReactNode;
}) {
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

      if (grab.moved < 6 && now - grab.t < 450) {
        s.tx = s.x;
        s.ty = s.y;
        onTap?.();
      }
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
  }, [onTap]);

  return (
    <div
      ref={el}
      className={`sticker ${className}`}
      role={onTap ? "button" : undefined}
      tabIndex={onTap ? 0 : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
      onKeyDown={(e) => {
        if (onTap && (e.key === "Enter" || e.key === " ")) {
          e.preventDefault();
          onTap();
        }
      }}
    >
      <div className="sticker-in">{children}</div>
    </div>
  );
}

/** "themb" as a die-cut sticker. The letters are glasses, about half full of butter. */
function Wordmark() {
  return (
    <span className="wm" aria-hidden>
      <span className="wm-cut">themb</span>
      <span className="wm-glass">themb</span>
      <span className="wm-fill">themb</span>
      <span className="wm-line">themb</span>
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

export function Soon({ fonts }: { fonts: string }) {
  const [locking, setLocking] = useState(false);
  const [openLock] = useState(() => () => setLocking(true));

  return (
    <main className={`moka ${fonts}`}>
      <h1 className="sr-only">themb, coming soon</h1>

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
      <Sticker className="st-wordmark" label="themb. Enter preview code" onTap={openLock}>
        <Wordmark />
      </Sticker>
      <Sticker className="st-cursor">
        <Cursor />
      </Sticker>

      {locking && (
        <div className="moka-lock">
          <PreviewLock onClose={() => setLocking(false)} />
        </div>
      )}
    </main>
  );
}
