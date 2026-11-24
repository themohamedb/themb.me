/**
 * Craft Notes — notes on interfaces, product behaviour, and the details that make software feel right.
 *
 * Every note has the same six parts:
 *   01 the observation · 02 the idea · 03 the science · 04 in the wild · 05 my take · 06 the craft rule
 *
 * Research widely, copy nothing, credit the original principle, and say what you'd do differently.
 * 001 and 002 are DRAFTS written to show the format. Rewrite them in your own words before publishing.
 */

export type NoteType =
  | "Laws"
  | "Principles"
  | "Patterns"
  | "Details"
  | "Teardowns"
  | "Case studies"
  | "Experiments"
  | "Craft"
  | "Product psychology"
  | "Where I live";

export type CraftNote = {
  n: string; // "001"
  slug: string;
  title: string;
  principle?: string; // the named principle behind it
  type: NoteType;
  season: number;
  status: "published" | "draft" | "planned";
  date?: string;
  observation?: string;
  idea?: string[];
  science?: { text: string; sources: { label: string; href: string }[] };
  wild?: { product: string; text: string }[];
  take?: string[];
  rule?: string;
};

export const notesIntro = {
  title: "Craft Notes",
  sub: "Notes on interfaces, product behaviour, and the details that make software feel right.",
};

export const notes: CraftNote[] = [
  {
    n: "001",
    slug: "complexity-has-to-live-somewhere",
    title: "Complexity Has to Live Somewhere",
    principle: "Tesler's Law",
    type: "Laws",
    season: 1,
    status: "draft",
    date: "2026-09-26",
    observation:
      "Setting an alarm on an old phone meant scrolling through hours, then minutes, then AM or PM. On a new phone you say “wake me at six.” Waking up at six didn't get any simpler. Someone else just did the work.",
    idea: [
      "Every task carries a minimum amount of complexity. You can't delete it. You can only move it.",
      "So the real design question is rarely “how do we make this simple?” It's “who carries the hard part: the person, or the product?”",
    ],
    science: {
      text: "Larry Tesler, who worked on interfaces at Xerox PARC and Apple, noticed that every application has a core of complexity that can't be removed. It has to be handled somewhere, either by the people who build the product or by the people who use it. It's often called the law of conservation of complexity.",
      sources: [{ label: "Laws of UX: Tesler's Law", href: "https://lawsofux.com/teslers-law/" }],
    },
    wild: [
      {
        product: "Maps apps",
        text: "You type a place name. The app works out the coordinates, the route and the traffic. The complexity is all still there, and none of it is yours.",
      },
      {
        product: "Apple Pay",
        text: "Card number, expiry and security code are handled once, at setup. After that, paying is a double-click. The work moved from every purchase to one moment.",
      },
      {
        product: "Most government forms",
        text: "The opposite. Forty fields, and every one is a question the system could have answered itself. The complexity is handed straight to you.",
      },
    ],
    take: [
      "At Nasiye we moved complexity away from people when we dropped passwords for SMS codes. Identity became the system's job, and the forgotten-password tickets mostly stopped.",
      "But there's a trap. Hide too much and people lose the feeling of control. When money moves, I'd rather keep one clear confirmation screen than make the amount invisible. Moving complexity is almost always right. Making it disappear completely isn't.",
    ],
    rule: "Don't remove complexity. Decide who carries it.",
  },
  {
    n: "002",
    slug: "waiting-is-part-of-the-experience",
    title: "Waiting Is Part of the Experience",
    principle: "Doherty Threshold",
    type: "Product psychology",
    season: 1,
    status: "draft",
    date: "2026-09-26",
    observation:
      "You tap play. Nothing happens for two seconds. So you tap again, and now it loads twice.",
    idea: [
      "Waiting feels shorter when you can see what's happening, and longer when you can't.",
      "Speed matters most. But when you can't be fast, you can still be honest about how long it'll take.",
    ],
    science: {
      text: "In 1982, IBM researchers Walter Doherty and Ahrvind Thadani found that people work much better when a system responds in under about 400 milliseconds, fast enough that neither side waits on the other. Jakob Nielsen's response-time limits add the rest: around 0.1 seconds feels instant, 1 second keeps your train of thought, and past 10 seconds people drift away.",
      sources: [
        { label: "Laws of UX: Doherty Threshold", href: "https://lawsofux.com/doherty-threshold/" },
        { label: "NN/g: Response Times, the 3 important limits", href: "https://www.nngroup.com/articles/response-times-3-important-limits/" },
      ],
    },
    wild: [
      {
        product: "YouTube",
        text: "Shows the shape of the page, grey blocks where the videos will be, before anything has loaded. You're already reading the layout while the content arrives.",
      },
      {
        product: "Instagram",
        text: "Starts uploading your photo while you're still writing the caption. By the time you tap share, most of the waiting has already happened.",
      },
    ],
    take: [
      "Spinners are fine for under a second. After that, people want progress, not motion.",
      "And the best wait is the one nobody sees: start the work before the tap. Load the next episode while the credits roll. Warm up the payment while the person is still choosing a plan.",
    ],
    rule: "If you can't make it faster, make it honest.",
  },
  { n: "003", slug: "your-users-already-know-how-apps-work", title: "Your Users Already Know How Apps Work", principle: "Jakob's Law", type: "Laws", season: 1, status: "planned" },
  { n: "004", slug: "every-extra-choice-has-a-cost", title: "Every Extra Choice Has a Cost", principle: "Hick's Law", type: "Laws", season: 1, status: "planned" },
  { n: "005", slug: "nothing-here-is-still-a-design-state", title: "Nothing Here Is Still a Design State", principle: "Empty states", type: "Patterns", season: 1, status: "planned" },
  { n: "006", slug: "never-make-users-wonder-if-it-worked", title: "Never Make Users Wonder If It Worked", principle: "Success states", type: "Patterns", season: 1, status: "planned" },
  { n: "007", slug: "errors-should-help-people-recover", title: "Errors Should Help People Recover", principle: "Error states", type: "Patterns", season: 1, status: "planned" },
  { n: "008", slug: "make-important-things-easy-to-reach", title: "Make Important Things Easy to Reach", principle: "Fitts's Law", type: "Laws", season: 1, status: "planned" },
  { n: "009", slug: "dont-show-everything-at-once", title: "Don't Show Everything at Once", principle: "Progressive disclosure", type: "Principles", season: 1, status: "planned" },
  { n: "010", slug: "defaults-are-product-decisions", title: "Defaults Are Product Decisions", principle: "Defaults", type: "Principles", season: 1, status: "planned" },
  { n: "011", slug: "a-notification-is-an-interruption", title: "A Notification Is an Interruption You Need to Earn", principle: "Notifications", type: "Details", season: 1, status: "planned" },
  { n: "012", slug: "beautiful-isnt-the-same-as-usable", title: "Beautiful Isn't the Same as Usable", principle: "Aesthetic-usability effect", type: "Laws", season: 1, status: "planned" },
  {
    n: "021",
    slug: "why-somali-mobile-payments-still-feel-like-ussd",
    title: "Why Somali Mobile Payments Still Feel Like USSD",
    principle: "Designing for where I live",
    type: "Where I live",
    season: 2,
    status: "planned",
  },
];

export const seasonOne = notes.filter((n) => n.season === 1);

export function getNote(slug: string) {
  return notes.find((n) => n.slug === slug && n.status !== "planned");
}
