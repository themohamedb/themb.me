export const locales = ["en", "so", "ar"] as const;
export type Locale = (typeof locales)[number];

/** A string in every language the site speaks. `so` and `ar` fall back to English. */
export type L = { en: string; so?: string; ar?: string };

export const localeMeta: Record<Locale, { label: string; short: string; dir: "ltr" | "rtl" }> = {
  en: { label: "English", short: "EN", dir: "ltr" },
  so: { label: "Soomaali", short: "SO", dir: "ltr" },
  ar: { label: "العربية", short: "ع", dir: "rtl" },
};

export function isLocale(value: unknown): value is Locale {
  return typeof value === "string" && (locales as readonly string[]).includes(value);
}

export function pick(value: L | string, locale: Locale): string {
  if (typeof value === "string") return value;
  return value[locale] ?? value.en;
}

/** Interface copy. Content (case studies, posts) lives in /content. */
export const ui = {
  nowBuilding: { en: "Now building", so: "Hadda dhisaya", ar: "أبني الآن" },
  work: { en: "Work", so: "Shaqo", ar: "أعمال" },
  about: { en: "About", so: "Aniga", ar: "عنّي" },
  workNote: {
    en: "Past work, broken down. How it was, what I changed, and how it shipped.",
    so: "Shaqadii hore, oo faahfaahsan. Sidii ay ahayd, waxa aan beddelay, iyo sida loo soo saaray.",
    ar: "أعمال سابقة مفصّلة: كيف كانت، وما الذي غيّرته، وكيف أُطلقت.",
  },

  log: { en: "Logbook", so: "Diiwaan", ar: "السجل" },
  logNote: {
    en: "Typing scores, what I'm watching this week, design notes and small things I build for fun.",
    so: "Xawaaraha garaacidda, waxa aan daawanayo toddobaadkan, qoraallo naqshadeed iyo waxyaabo yaryar oo aan madadaalo u dhiso.",
    ar: "سرعة الكتابة، وما أشاهده هذا الأسبوع، وملاحظات تصميم، وأشياء صغيرة أبنيها للمتعة.",
  },

  writing: { en: "Writing", so: "Qoraallo", ar: "كتابات" },
  tools: { en: "Tools", so: "Qalabka", ar: "أدوات" },
  toolsNote: {
    en: "What's open on my screen most days.",
    so: "Waxa inta badan shaashaddayda ka furan.",
    ar: "ما هو مفتوح على شاشتي معظم الأيام.",
  },
  toolsHint: {
    en: "Tap a tool to see what I use it for.",
    so: "Taabo qalab si aad u aragto waxa aan u isticmaalo.",
    ar: "اضغط على أداة لترى فيمَ أستخدمها.",
  },
  watching: { en: "This week", so: "Toddobaadkan", ar: "هذا الأسبوع" },
  watchingNote: {
    en: "Podcasts, videos and talks I'm watching this week.",
    so: "Podcast-yada, muuqaallada iyo khudbadaha aan daawanayo toddobaadkan.",
    ar: "البودكاست والفيديوهات والمحاضرات التي أشاهدها هذا الأسبوع.",
  },
  shelf: { en: "Shelf", so: "Buugaag", ar: "الرف" },
  shelfNote: {
    en: "What I'm reading right now.",
    so: "Waxa aan hadda akhrinayo.",
    ar: "ما أقرأه الآن.",
  },
  fun: { en: "For fun", so: "Madadaalo", ar: "للمتعة" },
  funNote: {
    en: "Apps I design for myself, because I wish they existed.",
    so: "Apps aan naftayda u naqshadeeyo, maxaa yeelay waxaan jeclaan lahaa inay jiraan.",
    ar: "تطبيقات أصممها لنفسي، لأنني تمنّيت لو كانت موجودة.",
  },
  contact: { en: "Say hello", so: "I soo salaan", ar: "تواصل" },
  all: { en: "All", so: "Dhammaan", ar: "الكل" },
  showAll: { en: "Show everything", so: "Tus dhammaan", ar: "عرض الكل" },
  showLess: { en: "Show less", so: "Tus wax yar", ar: "عرض أقل" },
  reading: { en: "Reading", so: "Waan akhrinayaa", ar: "أقرأه الآن" },
  read: { en: "Read", so: "Waan akhriyay", ar: "قرأته" },
  back: { en: "Back", so: "Dib u noqo", ar: "رجوع" },
  draft: { en: "Draft", so: "Qabyo", ar: "مسودة" },
  englishOnly: {
    en: "",
    so: "Qoraalkan hadda Ingiriis kaliya ayuu ku qoran yahay.",
    ar: "هذا النص متاح بالإنجليزية فقط حالياً.",
  },
  typingPrompt: {
    en: "My best is {wpm} wpm. Your turn.",
    so: "Natiijadayda ugu fiican waa {wpm} erey daqiiqaddii. Adigaa xiga.",
    ar: "أفضل رقم لي {wpm} كلمة في الدقيقة. دورك.",
  },
  typingStart: { en: "Start typing", so: "Bilow garaacidda", ar: "ابدأ الكتابة" },
  typingAgain: { en: "Again", so: "Mar kale", ar: "مرة أخرى" },
  typingResult: {
    en: "{wpm} wpm, {acc}% accurate.",
    so: "{wpm} erey/daq, {acc}% sax ah.",
    ar: "{wpm} كلمة/د، دقة {acc}%.",
  },
  typingWin: { en: "You beat me. Fair.", so: "Waad iga adkaatay. Hambalyo.", ar: "غلبتني. بجدارة." },
  typingBot: { en: "That's not a human speed. Nice try.", so: "Taasi ma aha xawaare bini'aadam. Isku day fiican.", ar: "هذه ليست سرعة بشرية. محاولة لطيفة." },
} satisfies Record<string, L>;

export function fill(template: string, values: Record<string, string | number>): string {
  return template.replace(/\{(\w+)\}/g, (_, key: string) => String(values[key] ?? ""));
}
