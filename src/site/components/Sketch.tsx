/**
 * Drawn-in-code interface sketches. Stand-ins until real screenshots exist,
 * and they stay sharp at any size. Colours come from CSS variables:
 * --sk-bg, --sk-line, --sk-fill, --sk-accent.
 */

export type SketchKind =
  | "phone-form"
  | "phone-otp"
  | "phone-grid"
  | "phone-pay"
  | "phone-ussd"
  | "phone-list"
  | "phone-hero"
  | "browser"
  | "browser-grid"
  | "tv"
  | "components";

const bar = (x: number, y: number, w: number, h = 6, key?: string, accent = false) => (
  <rect key={key} x={x} y={y} width={w} height={h} rx={h / 2} fill={accent ? "var(--sk-accent)" : "var(--sk-fill)"} />
);

function Phone({ children }: { children: React.ReactNode }) {
  return (
    <>
      <rect x="1" y="1" width="118" height="238" rx="18" fill="var(--sk-bg)" stroke="var(--sk-line)" strokeWidth="1.5" />
      <rect x="46" y="9" width="28" height="7" rx="3.5" fill="var(--sk-line)" />
      {children}
    </>
  );
}

function Browser({ children }: { children: React.ReactNode }) {
  return (
    <>
      <rect x="1" y="1" width="318" height="198" rx="10" fill="var(--sk-bg)" stroke="var(--sk-line)" strokeWidth="1.5" />
      <line x1="1" y1="20" x2="319" y2="20" stroke="var(--sk-line)" strokeWidth="1.5" />
      {[12, 22, 32].map((x) => (
        <circle key={x} cx={x} cy="10.5" r="3" fill="var(--sk-line)" />
      ))}
      {bar(110, 7.5, 100, 6)}
      {children}
    </>
  );
}

const sketches: Record<SketchKind, { vb: string; body: React.ReactNode }> = {
  "phone-form": {
    vb: "0 0 120 240",
    body: (
      <Phone>
        {bar(14, 34, 60, 8)}
        {[56, 82, 108, 134, 160].map((y) => (
          <g key={y}>
            {bar(14, y, 30, 4)}
            <rect x="14" y={y + 8} width="92" height="12" rx="4" fill="none" stroke="var(--sk-line)" />
          </g>
        ))}
        <rect x="14" y="200" width="92" height="18" rx="9" fill="var(--sk-fill)" />
      </Phone>
    ),
  },
  "phone-otp": {
    vb: "0 0 120 240",
    body: (
      <Phone>
        {bar(14, 40, 70, 8)}
        {bar(14, 54, 50, 4)}
        {[0, 1, 2, 3].map((i) => (
          <rect key={i} x={14 + i * 24} y="74" width="20" height="26" rx="6" fill="none" stroke={i < 2 ? "var(--sk-accent)" : "var(--sk-line)"} strokeWidth="1.5" />
        ))}
        {[0, 1].map((i) => (
          <circle key={i} cx={24 + i * 24} cy="87" r="3" fill="var(--sk-accent)" />
        ))}
        {bar(14, 112, 44, 4)}
        <rect x="14" y="200" width="92" height="18" rx="9" fill="var(--sk-accent)" />
      </Phone>
    ),
  },
  "phone-grid": {
    vb: "0 0 120 240",
    body: (
      <Phone>
        <rect x="10" y="26" width="100" height="56" rx="8" fill="var(--sk-accent)" opacity="0.85" />
        {bar(10, 92, 40, 5)}
        {[0, 1, 2].map((i) => (
          <rect key={i} x={10 + i * 34} y="102" width="30" height="44" rx="5" fill="var(--sk-fill)" />
        ))}
        {bar(10, 156, 50, 5)}
        {[0, 1, 2].map((i) => (
          <rect key={i} x={10 + i * 34} y="166" width="30" height="44" rx="5" fill="var(--sk-fill)" />
        ))}
        <line x1="1" y1="218" x2="119" y2="218" stroke="var(--sk-line)" />
        {[24, 48, 72, 96].map((x) => (
          <circle key={x} cx={x} cy="228" r="3" fill="var(--sk-line)" />
        ))}
      </Phone>
    ),
  },
  "phone-pay": {
    vb: "0 0 120 240",
    body: (
      <Phone>
        {bar(14, 34, 50, 8)}
        {[54, 90].map((y, i) => (
          <g key={y}>
            <rect x="14" y={y} width="92" height="30" rx="8" fill="none" stroke={i === 1 ? "var(--sk-accent)" : "var(--sk-line)"} strokeWidth="1.5" />
            {bar(22, y + 9, 36, 5)}
            {bar(22, y + 18, 22, 4)}
            <circle cx="94" cy={y + 15} r="5" fill={i === 1 ? "var(--sk-accent)" : "none"} stroke="var(--sk-line)" />
          </g>
        ))}
        <rect x="20" y="138" width="80" height="50" rx="10" fill="var(--sk-fill)" />
        {bar(30, 150, 44, 5)}
        {[0, 1, 2, 3].map((i) => (
          <circle key={i} cx={40 + i * 12} cy="170" r="3" fill="var(--sk-line)" />
        ))}
        <rect x="14" y="200" width="92" height="18" rx="9" fill="var(--sk-accent)" />
      </Phone>
    ),
  },
  "phone-ussd": {
    vb: "0 0 120 240",
    body: (
      <Phone>
        <rect x="14" y="40" width="92" height="84" rx="4" fill="var(--sk-fill)" />
        {[50, 62, 74, 86, 98].map((y, i) => bar(22, y, i % 2 ? 50 : 66, 4, String(y)))}
        {[0, 1, 2].flatMap((r) =>
          [0, 1, 2].map((c) => <circle key={`${r}${c}`} cx={36 + c * 24} cy={146 + r * 22} r="8" fill="none" stroke="var(--sk-line)" />),
        )}
        <circle cx="60" cy="214" r="9" fill="var(--sk-line)" />
      </Phone>
    ),
  },
  "phone-list": {
    vb: "0 0 120 240",
    body: (
      <Phone>
        <rect x="1" y="20" width="118" height="20" fill="var(--sk-fill)" />
        {bar(10, 27, 40, 6)}
        {[48, 80, 112, 144, 176].map((y) => (
          <g key={y}>
            <rect x="10" y={y} width="36" height="24" rx="3" fill="var(--sk-fill)" />
            {bar(52, y + 5, 52, 5)}
            {bar(52, y + 14, 34, 4)}
          </g>
        ))}
        <line x1="1" y1="214" x2="119" y2="214" stroke="var(--sk-line)" />
        {[20, 46, 72, 98].map((x) => (
          <rect key={x} x={x - 6} y="222" width="12" height="8" rx="2" fill="var(--sk-line)" />
        ))}
      </Phone>
    ),
  },
  "phone-hero": {
    vb: "0 0 120 240",
    body: (
      <Phone>
        <rect x="1" y="1" width="118" height="110" rx="18" fill="var(--sk-accent)" opacity="0.9" />
        <rect x="1" y="60" width="118" height="51" fill="var(--sk-accent)" />
        {bar(12, 78, 60, 8)}
        <rect x="12" y="92" width="34" height="11" rx="5.5" fill="var(--sk-bg)" />
        {[0, 1, 2].map((i) => (
          <rect key={i} x={12 + i * 30} y="120" width="26" height="9" rx="4.5" fill={i === 0 ? "var(--sk-accent)" : "var(--sk-fill)"} />
        ))}
        {bar(12, 140, 44, 5)}
        {[0, 1, 2, 3].map((i) => (
          <rect key={i} x={12 + i * 30} y="150" width="26" height="40" rx="5" fill="var(--sk-fill)" />
        ))}
        <rect x="24" y="208" width="72" height="20" rx="10" fill="var(--sk-bg)" stroke="var(--sk-line)" />
        {[36, 52, 68, 84].map((x) => (
          <circle key={x} cx={x} cy="218" r="3" fill={x === 36 ? "var(--sk-accent)" : "var(--sk-line)"} />
        ))}
      </Phone>
    ),
  },
  browser: {
    vb: "0 0 320 200",
    body: (
      <Browser>
        {bar(20, 34, 30, 6)}
        {bar(240, 34, 60, 6)}
        {bar(20, 70, 170, 14)}
        {bar(20, 92, 120, 14)}
        {bar(20, 118, 140, 5)}
        <rect x="20" y="136" width="64" height="18" rx="9" fill="var(--sk-accent)" />
        <rect x="200" y="58" width="100" height="120" rx="12" fill="var(--sk-fill)" />
      </Browser>
    ),
  },
  "browser-grid": {
    vb: "0 0 320 200",
    body: (
      <Browser>
        <rect x="14" y="30" width="292" height="70" rx="8" fill="var(--sk-accent)" opacity="0.85" />
        {bar(26, 76, 80, 8, undefined)}
        {[0, 1, 2, 3, 4, 5].map((i) => (
          <rect key={i} x={14 + i * 49} y="112" width="44" height="66" rx="6" fill="var(--sk-fill)" />
        ))}
      </Browser>
    ),
  },
  tv: {
    vb: "0 0 320 200",
    body: (
      <>
        <rect x="1" y="1" width="318" height="180" rx="8" fill="var(--sk-bg)" stroke="var(--sk-line)" strokeWidth="1.5" />
        <rect x="130" y="184" width="60" height="4" rx="2" fill="var(--sk-line)" />
        {bar(20, 24, 120, 12)}
        {bar(20, 44, 80, 5)}
        {[0, 1, 2, 3, 4].map((i) => (
          <rect
            key={i}
            x={20 + i * 58}
            y="100"
            width="52"
            height="66"
            rx="6"
            fill={i === 1 ? "none" : "var(--sk-fill)"}
            stroke={i === 1 ? "var(--sk-accent)" : "none"}
            strokeWidth="2.5"
          />
        ))}
      </>
    ),
  },
  components: {
    vb: "0 0 320 200",
    body: (
      <>
        <rect x="1" y="1" width="318" height="198" rx="10" fill="var(--sk-bg)" stroke="var(--sk-line)" strokeWidth="1.5" />
        {[0, 1, 2, 3, 4, 5].map((i) => (
          <circle key={i} cx={28 + i * 24} cy="30" r="9" fill={i === 0 ? "var(--sk-accent)" : "var(--sk-fill)"} opacity={1 - i * 0.12} />
        ))}
        {bar(190, 22, 110, 16)}
        <rect x="20" y="56" width="64" height="20" rx="10" fill="var(--sk-accent)" />
        <rect x="92" y="56" width="64" height="20" rx="10" fill="none" stroke="var(--sk-line)" />
        <rect x="164" y="56" width="20" height="20" rx="10" fill="var(--sk-fill)" />
        <rect x="20" y="88" width="136" height="22" rx="6" fill="none" stroke="var(--sk-line)" />
        <rect x="190" y="52" width="110" height="130" rx="10" fill="var(--sk-fill)" />
        <rect x="20" y="122" width="30" height="16" rx="8" fill="var(--sk-accent)" />
        <circle cx="42" cy="130" r="6" fill="var(--sk-bg)" />
        <rect x="60" y="122" width="30" height="16" rx="8" fill="var(--sk-fill)" />
        <circle cx="68" cy="130" r="6" fill="var(--sk-bg)" />
        {[0, 1, 2].map((i) => bar(20, 152 + i * 11, 136 - i * 30, 5, String(i)))}
      </>
    ),
  },
};

export function Sketch({ kind, className, label }: { kind: SketchKind; className?: string; label?: string }) {
  const s = sketches[kind];
  return (
    <svg viewBox={s.vb} className={className} role={label ? "img" : undefined} aria-label={label} aria-hidden={label ? undefined : true}>
      {s.body}
    </svg>
  );
}
