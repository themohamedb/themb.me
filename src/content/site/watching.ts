/**
 * Watching — podcasts, videos and talks, week by week. Nothing is ever deleted:
 * older weeks become the archive.
 *
 * Each week: set `thisWeek` to Monday's date, and add what you watched with that `week`.
 * Put what you're on right now first.
 *
 *   id       YouTube id (the part after youtu.be/ or ?v=)
 *   summary  what it's about, in plain words (these ones come from each episode's notes)
 *   topics   what it relates to, used for the archive filters
 *   skills   what it helps with
 *   note     optional: your own take, in your own words
 */

export type WatchKind = "podcast" | "video" | "talk" | "interview";

export type WatchItem = {
  id: string;
  week: string; // Monday of the week you watched it, YYYY-MM-DD
  kind: WatchKind;
  title: string;
  channel: string;
  length: string; // mm:ss or h:mm:ss
  summary: string;
  topics: string[];
  skills: string[];
  note?: string;
};

export const thisWeek = "2026-09-21";

export const watching: WatchItem[] = [
  {
    id: "YXUhLbV8Nrg",
    week: "2026-09-21",
    kind: "talk",
    title: "Steve Jobs at MIT, 1992",
    channel: "MIT Sloan talk · Steve Jobs",
    length: "1:12:53",
    summary:
      "A talk from his NeXT years, after he'd been pushed out of Apple. What he learned from being fired, and how he thought about building products, building teams and where computing was heading.",
    topics: ["Leadership", "Product strategy"],
    skills: ["Product vision", "Building teams"],
  },
  {
    id: "GLvFTMtw4Jk",
    week: "2026-09-21",
    kind: "talk",
    title: "Raise the ceiling: how to scale intent, quality, and artistry with AI",
    channel: "Lenny's Podcast · Katie Dill, Head of Design at Stripe",
    length: "21:48",
    summary:
      "AI makes building easier, and that's how products end up as generic “zombie UI”. Katie argues that great design still comes from a clear point of view, knowing your users and care in the details, and shows how to build those standards into AI tools, edit past the first draft, and use AI to make things more original.",
    topics: ["Design", "AI"],
    skills: ["Setting a quality bar", "Editing AI output", "Product taste"],
  },
  {
    id: "bhnfZhJWCWY",
    week: "2026-09-21",
    kind: "podcast",
    title: "How to consistently go viral: Nikita Bier's playbook for winning at consumer apps",
    channel: "Lenny's Podcast · Nikita Bier",
    length: "1:38:21",
    summary:
      "The inside story of how TBH and Gas grew so fast, what makes a consumer app spread, why teens are such a good first audience, and why lasting social products are so hard to build. Plus his time as a PM at Facebook and advice for founders.",
    topics: ["Growth", "Consumer apps"],
    skills: ["Growth loops", "Launching consumer apps", "Designing for teens"],
  },
  {
    id: "DqF08Dz3nok",
    week: "2026-09-21",
    kind: "talk",
    title: "How to run your product team like a research lab",
    channel: "Lenny's Podcast · Dan Shipper, CEO of Every",
    length: "18:32",
    summary:
      "When AI capabilities change this quickly, keep a small research lab next to the product team. The lab runs fast experiments and tests them in real work; the best ones move into the main product while the team keeps improving what already works.",
    topics: ["AI", "Product strategy"],
    skills: ["Rapid experiments", "Prototyping", "Team structure"],
  },
  {
    id: "Ybrl4FYM57c",
    week: "2026-09-21",
    kind: "podcast",
    title: "What happens after coding is solved?",
    channel: "Lenny's Podcast · Fiona Fung (Claude Code & Cowork)",
    length: "1:38:45",
    summary:
      "Fiona leads the teams behind Claude Code and Cowork at Anthropic. What changes when a team ships eight times more code: how review and verification work now, who to hire, how AI “routines” change a manager's day, moving from token counts to ROI, and keeping skills from fading.",
    topics: ["AI", "Engineering", "Leadership"],
    skills: ["AI-native workflows", "Reviewing AI code", "Leading AI-native teams"],
  },
];

/** Seconds in "h:mm:ss" or "mm:ss". */
const seconds = (length: string) => length.split(":").map(Number).reduce((acc, n) => acc * 60 + n, 0);

/** Total running time, e.g. "3 h 57 m". */
export function totalTime(items: WatchItem[]) {
  const secs = items.reduce((sum, w) => sum + seconds(w.length), 0);
  const h = Math.floor(secs / 3600);
  const m = Math.round((secs % 3600) / 60);
  return h ? `${h} h ${m} m` : `${m} m`;
}

/** The Monday before a given Monday. */
export function weekBefore(week: string) {
  const d = new Date(`${week}T00:00:00Z`);
  d.setUTCDate(d.getUTCDate() - 7);
  return d.toISOString().slice(0, 10);
}
