import type { L } from "@/site/i18n";

/**
 * SAMPLE ENTRIES — replace with your own. Newest first.
 *
 * Optional extras, used when you click a filter:
 *   image     — a proof screenshot or certificate scan in /public (e.g. "/log/ux-cert.jpg")
 *   issuer    — who issued a certificate or ran a course
 *   credential— the verify link for a certificate
 *   progress  — [done, total] for courses and code challenges
 */

export type LogKind = "typing" | "watching" | "language" | "design" | "code" | "course" | "certificate" | "skill" | "fun";

export const logKinds: Record<LogKind, L> = {
  typing: { en: "Typing", so: "Garaacid", ar: "كتابة" },
  watching: { en: "Watching", so: "Daawasho", ar: "أشاهد" },
  language: { en: "Languages", so: "Luqadaha", ar: "اللغات" },
  design: { en: "Design & UX laws", so: "Naqshadda & xeerarka UX", ar: "التصميم وقوانين UX" },
  code: { en: "Code", so: "Koodh", ar: "برمجة" },
  course: { en: "Courses", so: "Koorsooyin", ar: "دورات" },
  certificate: { en: "Certificates", so: "Shahaadooyin", ar: "شهادات" },
  skill: { en: "Learned", so: "Waxaan bartay", ar: "تعلّمت" },
  fun: { en: "Building", so: "Waxa aan dhisayo", ar: "ما أبنيه" },
};

/** The logbook only shows these: fun challenges, the design series, and side projects. */
export const logbookKinds: LogKind[] = ["typing", "watching", "design", "fun"];

export type LogEntry = {
  date: string; // YYYY-MM-DD
  kind: LogKind;
  title: string | L;
  meta?: string | L;
  href?: string;
  image?: string;
  issuer?: string;
  credential?: string;
  progress?: [number, number];
};

export const log: LogEntry[] = [
  { date: "2026-10-18", kind: "fun", title: { en: "Hiddo, the first Somali UI library. Preparing v1", so: "Hiddo, maktabadda UI ee Soomaaliyeed ee ugu horreysa. Diyaarinta v1", ar: "أول مكتبة واجهات صومالية، Hiddo. أجهّز الإصدار الأول" }, meta: { en: "in progress", so: "socda", ar: "قيد العمل" }, href: "/work/hiddo" },
  { date: "2026-10-18", kind: "fun", title: { en: "Plaininvoice, invoices without the admin", so: "Plaininvoice, qaansheegyo aan dhib lahayn", ar: "فواتير بلا عناء مع Plaininvoice" }, meta: { en: "try it ↗", so: "tijaabi ↗", ar: "جرّبه ↗" }, href: "https://invoice.themb.me" },
  { date: "2026-09-24", kind: "language", title: "Read a full page of Arabic without a dictionary", meta: "العربية" },
  { date: "2026-09-26", kind: "design", title: "Craft Note 002: Waiting Is Part of the Experience", meta: "Doherty", href: "/craft/waiting-is-part-of-the-experience" },
  { date: "2026-09-26", kind: "design", title: "Craft Note 001: Complexity Has to Live Somewhere", meta: "Tesler", href: "/craft/complexity-has-to-live-somewhere" },
  { date: "2026-09-12", kind: "design", title: { en: "Play button, six variants, prototyped in code", so: "Badhanka daarista, lix nooc, oo koodh lagu tijaabiyay", ar: "زر التشغيل، ست نسخ، بنموذج أولي بالكود" }, meta: "Figma" },
  { date: "2026-08-28", kind: "design", title: { en: "Video scrubber that shows buffered time", so: "Xariiqda muuqaalka oo muujisa inta horay u soo degtay", ar: "شريط تقديم للفيديو يُظهر الجزء المحمَّل مسبقاً" }, meta: "Figma" },
  { date: "2026-09-21", kind: "typing", title: { en: "New best on monkeytype, 60s English", so: "Natiijo cusub oo ugu fiican monkeytype, 60 ilbiriqsi, Ingiriis", ar: "رقم قياسي جديد على monkeytype، ٦٠ ثانية بالإنجليزية" }, meta: "92 wpm", href: "https://monkeytype.com" },
  { date: "2026-09-14", kind: "skill", title: "CSS anchor positioning, finally understood it", meta: "today I learned" },
  { date: "2026-08-19", kind: "code", title: "25 days of small React components", meta: "25/25", progress: [25, 25] },
  { date: "2026-08-03", kind: "course", title: "Interaction Design Foundation: Mobile UX", meta: "8 weeks", issuer: "IxDF", progress: [8, 8] },
  { date: "2026-07-11", kind: "certificate", title: "Google UX Design Professional Certificate", meta: "Coursera", issuer: "Google", credential: "https://coursera.org" },
  { date: "2026-06-28", kind: "typing", title: { en: "Typing in Somali is slower than in English", so: "Garaacidda Af-Soomaaliga way ka gaabisan tahay tan Ingiriisiga", ar: "الكتابة بالصومالية أبطأ منها بالإنجليزية" }, meta: "71 wpm" },
  { date: "2026-06-20", kind: "course", title: "CS50x: Introduction to Computer Science", meta: "in progress", issuer: "Harvard", progress: [6, 10] },
  { date: "2026-07-01", kind: "language", title: "Started learning Arabic properly, 20 minutes a day", meta: "day 1" },
  { date: "2026-06-10", kind: "skill", title: "Wrote my first shader. It's a gradient. It counts.", meta: "GLSL" },
  { date: "2026-05-30", kind: "code", title: "100 days of code", meta: "64/100", progress: [64, 100] },
  { date: "2026-05-22", kind: "code", title: "Rebuilt this site in a weekend", meta: "Next.js" },
  { date: "2026-04-15", kind: "certificate", title: "Meta Front-End Developer Professional Certificate", meta: "Coursera", issuer: "Meta", credential: "https://coursera.org" },
  { date: "2026-02-02", kind: "certificate", title: "Accessibility Fundamentals", meta: "Credential", issuer: "Microsoft Learn", credential: "https://learn.microsoft.com" },
];

/**
 * Typing journey. `days` is one entry per day you practised: [date, best wpm that day].
 * Paste your real history here (monkeytype → account → export). Until then it's a
 * SAMPLE journey, generated the same way on server and browser so it never flickers.
 */
function sampleJourney(): [string, number][] {
  let seed = 7;
  const rand = (): number => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const start = Date.UTC(2026, 2, 1); // 1 Mar 2026
  const end = Date.UTC(2026, 8, 21); // 21 Sep 2026
  const total = Math.round((end - start) / 864e5);
  const out: [string, number][] = [];
  let yesterday = true;
  for (let i = 0; i <= total; i++) {
    const practised: boolean = i === total || rand() < (yesterday ? 0.82 : 0.5);
    yesterday = practised;
    if (!practised) continue;
    const t = i / total;
    const trend = 56 + 34 * (1 - Math.pow(1 - t, 1.6));
    const wpm = i === total ? 92 : Math.min(91, Math.round(trend + (rand() - 0.5) * 7));
    out.push([new Date(start + i * 864e5).toISOString().slice(0, 10), wpm]);
  }
  return out;
}

export const typing = {
  best: 92,
  accuracy: 98,
  tests: 214,
  mode: "60s · English",
  image: undefined as string | undefined, // e.g. "/log/monkeytype-92.png"
  days: sampleJourney(),
};

export const typingBest = typing.best;

/* ——— languages ——— */

/** CEFR levels, A1 (beginner) to C2 (mastery). */
export const cefr = ["A1", "A2", "B1", "B2", "C1", "C2"] as const;
export type Level = (typeof cefr)[number] | "native";

export type Language = {
  name: string; // in its own script
  english: string;
  status: "native" | "mastering" | "learning";
  level: Level;
  note: L;
  focus?: { label: string; done: boolean }[];
  days?: [string, number][]; // [date, minutes practised]
};

/** SAMPLE practice days for Arabic: [date, minutes]. Replace with your own log. */
function arabicDays(): [string, number][] {
  let seed = 11;
  const rand = (): number => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const start = Date.UTC(2026, 6, 1); // 1 Jul 2026
  const end = Date.UTC(2026, 8, 25); // 25 Sep 2026
  const out: [string, number][] = [];
  let yesterday = true;
  for (let t = start; t <= end; t += 864e5) {
    const on: boolean = t === start || t === end || rand() < (yesterday ? 0.85 : 0.55);
    yesterday = on;
    if (on) out.push([new Date(t).toISOString().slice(0, 10), 10 + Math.round(rand() * 35)]);
  }
  return out;
}

export const languages: Language[] = [
  {
    name: "العربية",
    english: "Arabic",
    status: "learning",
    level: "A2",
    note: {
      en: "Learning now. Twenty minutes a day, mostly reading and listening to the news slowly.",
      so: "Hadda ayaan baranayaa. Labaatan daqiiqo maalintii, inta badan akhris iyo dhageysiga wararka oo si tartiib ah.",
      ar: "أتعلّمها الآن. عشرون دقيقة يومياً، غالباً قراءة واستماع للأخبار ببطء.",
    },
    focus: [
      { label: "Alphabet & sounds", done: true },
      { label: "Reading short texts", done: true },
      { label: "Verb patterns", done: false },
      { label: "Speaking without notes", done: false },
    ],
    days: arabicDays(),
  },
  {
    name: "English",
    english: "English",
    status: "mastering",
    level: "C1",
    note: {
      en: "I work in it every day. Now I'm working on the last part: writing that sounds like me, not like a textbook.",
      so: "Maalin kasta ayaan ku shaqeeyaa. Hadda waxaan ku jiraa qaybta ugu dambeysa: qoraal ii eg, oo aan u ekayn buug dugsi.",
      ar: "أعمل بها كل يوم. الآن أعمل على الجزء الأخير: كتابة تشبهني، لا تشبه الكتب المدرسية.",
    },
    focus: [
      { label: "Reading a book a month in English", done: true },
      { label: "Writing on this site", done: true },
      { label: "Speaking on stage", done: false },
    ],
  },
  {
    name: "Soomaali",
    english: "Somali",
    status: "native",
    level: "native",
    note: {
      en: "My first language. I design every Nasiye screen in Somali first.",
      so: "Afkayga hooyo. Shaashad kasta oo Nasiye ah, marka hore Af-Soomaali ayaan ku naqshadeeyaa.",
      ar: "لغتي الأم. أصمم كل شاشة في Nasiye بالصومالية أولاً.",
    },
  },
];
