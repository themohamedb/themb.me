"use client";

import { useRef, useState } from "react";
import type { SpecimenKey } from "@/content/site/practice";

/** Live, working versions of components from the design practice. */

function Play() {
  const [on, setOn] = useState(false);
  return (
    <button type="button" className="sp-play" data-on={on} onClick={() => setOn((v) => !v)} aria-pressed={on}>
      <span className="sp-play-icon" aria-hidden>
        {on ? (
          <span className="sp-eq">
            <i />
            <i />
            <i />
          </span>
        ) : (
          <svg viewBox="0 0 16 16">
            <path d="M5 3.2v9.6c0 .5.5.8.9.5l7.2-4.8c.4-.3.4-.8 0-1.1L5.9 2.7c-.4-.3-.9 0-.9.5Z" fill="currentColor" />
          </svg>
        )}
      </span>
      {on ? "Playing" : "Play"}
    </button>
  );
}

function Toggle() {
  const [on, setOn] = useState(true);
  return (
    <button type="button" role="switch" aria-checked={on} className="sp-switch-row" onClick={() => setOn((v) => !v)}>
      <span>Autoplay next</span>
      <span className="sp-switch" data-on={on} aria-hidden>
        <span />
      </span>
    </button>
  );
}

function Segmented() {
  const opts = ["Movies", "Series", "Kids"];
  const [i, setI] = useState(0);
  return (
    <div className="sp-seg" role="radiogroup" style={{ "--i": i } as React.CSSProperties}>
      <span className="sp-seg-pill" aria-hidden />
      {opts.map((o, k) => (
        <button key={o} type="button" role="radio" aria-checked={k === i} onClick={() => setI(k)}>
          {o}
        </button>
      ))}
    </div>
  );
}

function Otp() {
  const [code, setCode] = useState("");
  const input = useRef<HTMLInputElement>(null);
  const done = code.length === 4;
  return (
    <label className="sp-otp" dir="ltr" data-done={done} onClick={() => input.current?.focus()}>
      {[0, 1, 2, 3].map((k) => (
        <span key={k} data-filled={k < code.length} data-current={k === code.length}>
          {code[k] ?? ""}
        </span>
      ))}
      <input
        ref={input}
        value={code}
        inputMode="numeric"
        maxLength={4}
        aria-label="Code"
        onChange={(e) => setCode(e.target.value.replace(/\D/g, "").slice(0, 4))}
        onFocus={() => done && setCode("")}
      />
    </label>
  );
}

function Avatars() {
  const people = [
    ["HA", 20],
    ["MB", 250],
    ["SO", 150],
    ["AY", 320],
  ] as const;
  return (
    <div className="sp-avatars">
      {people.map(([n, h]) => (
        <span key={n} style={{ "--h": h } as React.CSSProperties}>
          {n}
        </span>
      ))}
      <em>+3</em>
    </div>
  );
}

function Scrubber() {
  const [hover, setHover] = useState<number | null>(null);
  const [pos, setPos] = useState(0.34);
  const track = useRef<HTMLDivElement>(null);
  const total = 42 * 60 + 18; // a 42-minute episode
  const at = (x: number) => {
    const r = track.current!.getBoundingClientRect();
    return Math.min(1, Math.max(0, (x - r.left) / r.width));
  };
  const time = (p: number) => {
    const s = Math.round(p * total);
    return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;
  };
  return (
    <div className="sp-scrub">
      <div
        ref={track}
        className="sp-scrub-track"
        onPointerMove={(e) => setHover(at(e.clientX))}
        onPointerLeave={() => setHover(null)}
        onPointerDown={(e) => setPos(at(e.clientX))}
      >
        <span className="sp-scrub-buffer" style={{ width: "62%" }} />
        <span className="sp-scrub-played" style={{ width: `${pos * 100}%` }} />
        <span className="sp-scrub-thumb" style={{ left: `${pos * 100}%` }} />
        {hover !== null && (
          <span className="sp-scrub-tip" style={{ left: `${hover * 100}%` }}>
            {time(hover)}
          </span>
        )}
      </div>
      <div className="sp-scrub-times">
        <span>{time(pos)}</span>
        <span>{time(1)}</span>
      </div>
    </div>
  );
}

function Like() {
  const [liked, setLiked] = useState(false);
  const [n, setN] = useState(1284);
  const [burst, setBurst] = useState(0);
  return (
    <button
      type="button"
      className="sp-like"
      data-on={liked}
      aria-pressed={liked}
      onClick={() => {
        setLiked((v) => !v);
        setN((c) => c + (liked ? -1 : 1));
        if (!liked) setBurst((b) => b + 1);
      }}
    >
      <span className="sp-heart" aria-hidden>
        <svg viewBox="0 0 16 16">
          <path d="M8 13.6 2.7 8.5a3.2 3.2 0 0 1 4.5-4.6L8 4.7l.8-.8a3.2 3.2 0 0 1 4.5 4.6Z" />
        </svg>
        {burst > 0 && (
          <span className="sp-burst" key={burst}>
            {Array.from({ length: 8 }, (_, k) => (
              <i key={k} style={{ "--a": `${k * 45}deg` } as React.CSSProperties} />
            ))}
          </span>
        )}
      </span>
      <span className="tabular">{n.toLocaleString("en-US")}</span>
    </button>
  );
}

const map: Record<SpecimenKey, () => React.JSX.Element> = {
  play: Play,
  toggle: Toggle,
  segmented: Segmented,
  otp: Otp,
  avatars: Avatars,
  scrubber: Scrubber,
  like: Like,
};

export function Specimen({ kind }: { kind: SpecimenKey }) {
  const C = map[kind];
  return <C />;
}
