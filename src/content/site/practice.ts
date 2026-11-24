/**
 * Design and code practice — the days, the components, the features.
 *
 * SAMPLE DATA. Replace:
 *   designDays / codeDays  → one [date, amount] per day (hours designed, commits made)
 *   components             → the real components you built; add `figma` links and
 *                            `image` screenshots in /public/log/design/
 *   features               → what you actually shipped
 */

export type SpecimenKey = "play" | "toggle" | "segmented" | "otp" | "avatars" | "scrubber" | "like";

export type Component = {
  name: string;
  specimen: SpecimenKey;
  made: string; // YYYY-MM-DD
  variants: number;
  note: string;
  figma?: string;
  image?: string;
};

export type Feature = {
  title: string;
  project: string;
  date: string;
  stack: string[];
  commits: number;
  note: string;
  href?: string;
};

/** Seeded, so server and browser draw exactly the same sample. */
function sampleDays(seed: number, from: [number, number, number], to: [number, number, number], value: (r: number, t: number) => number) {
  let s = seed;
  const rand = (): number => (s = (s * 16807) % 2147483647) / 2147483647;
  const start = Date.UTC(...from);
  const end = Date.UTC(...to);
  const out: [string, number][] = [];
  let yesterday = true;
  for (let t = start; t <= end; t += 864e5) {
    const weekend = [5, 6].includes(new Date(t).getUTCDay()); // Fri/Sat off, most weeks
    const on: boolean = t === end || rand() < (weekend ? 0.3 : yesterday ? 0.86 : 0.6);
    yesterday = on;
    if (on) out.push([new Date(t).toISOString().slice(0, 10), value(rand(), (t - start) / (end - start))]);
  }
  return out;
}

export const designDays = sampleDays(3, [2026, 2, 1], [2026, 8, 25], (r) => 1 + Math.round(r * 6));
export const codeDays = sampleDays(5, [2026, 2, 1], [2026, 8, 25], (r, t) => 1 + Math.round(r * (4 + t * 10)));

export const components: Component[] = [
  {
    name: "Play button",
    specimen: "play",
    made: "2026-09-12",
    variants: 6,
    note: "The button on every Nasiye poster. Press it: it turns into a live equaliser.",
  },
  {
    name: "Video scrubber",
    specimen: "scrubber",
    made: "2026-08-28",
    variants: 4,
    note: "Shows what's buffered, and the time under your finger before you let go.",
  },
  {
    name: "Code input",
    specimen: "otp",
    made: "2026-07-30",
    variants: 3,
    note: "The four boxes from our phone sign-in. Type a code.",
  },
  {
    name: "Segmented control",
    specimen: "segmented",
    made: "2026-07-14",
    variants: 3,
    note: "Movies, series, kids. The pill slides; it doesn't jump.",
  },
  {
    name: "Like",
    specimen: "like",
    made: "2026-06-21",
    variants: 2,
    note: "A small burst when you like something. Counts up.",
  },
  {
    name: "Avatar stack",
    specimen: "avatars",
    made: "2026-05-30",
    variants: 4,
    note: "Who's watching together. Hover to fan them out.",
  },
  {
    name: "Switch",
    specimen: "toggle",
    made: "2026-04-18",
    variants: 3,
    note: "Autoplay next episode. A spring, not a slide.",
  },
];

export const features: Feature[] = [
  {
    title: "Phone number sign-in with SMS codes",
    project: "Nasiye app",
    date: "2025-11-10",
    stack: ["React Native", "Node", "SMS gateway"],
    commits: 64,
    note: "Replaced email and passwords. Code auto-fills on Android.",
  },
  {
    title: "EVC Plus checkout inside the app",
    project: "Nasiye app",
    date: "2025-09-02",
    stack: ["React Native", "Payments API"],
    commits: 88,
    note: "Pay with your PIN without leaving the app, with a clear waiting state.",
  },
  {
    title: "Web player with HLS streaming",
    project: "nasiye.com",
    date: "2024-12-15",
    stack: ["Next.js", "hls.js"],
    commits: 120,
    note: "Every title got a page you can press play on, down to 360px wide.",
  },
  {
    title: "Design tokens from Figma to code",
    project: "Design system",
    date: "2024-10-01",
    stack: ["Figma API", "Style Dictionary"],
    commits: 37,
    note: "Colours and spacing export straight from Figma, so nobody copies hex codes by hand.",
  },
  {
    title: "This website",
    project: "themb.me",
    date: "2026-09-26",
    stack: ["Next.js", "TypeScript", "CSS"],
    commits: 150,
    note: "Three languages, a 3D shelf, a drawing toy and a handful of tools.",
    href: "/",
  },
  {
    title: "Sawir, a drawing canvas",
    project: "Side project",
    date: "2026-09-25",
    stack: ["Canvas API", "React"],
    commits: 22,
    note: "Seven pens that behave like real ones, with undo and PNG export.",
    href: "/draw",
  },
];
