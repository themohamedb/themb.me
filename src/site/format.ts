import type { Locale } from "./i18n";

/*
 * Dates are formatted by hand, not with Intl, because Node's and the browser's
 * ICU data disagree (e.g. Somali "Sep" vs "Seb"), which breaks hydration.
 * Order is always day · month · year. Digits stay Western in every language, to match years and stats.
 */

const months: Record<Locale, { short: string[]; long: string[] }> = {
  en: {
    short: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"],
    long: ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"],
  },
  so: {
    short: ["Jan", "Feb", "Mar", "Abr", "May", "Jun", "Lul", "Ago", "Seb", "Okt", "Nof", "Dis"],
    long: ["Janaayo", "Febraayo", "Maarso", "Abriil", "Maajo", "Juun", "Luuliyo", "Agoosto", "Sebtembar", "Oktoobar", "Nofembar", "Desembar"],
  },
  ar: {
    short: ["يناير", "فبراير", "مارس", "أبريل", "مايو", "يونيو", "يوليو", "أغسطس", "سبتمبر", "أكتوبر", "نوفمبر", "ديسمبر"],
    long: ["يناير", "فبراير", "مارس", "أبريل", "مايو", "يونيو", "يوليو", "أغسطس", "سبتمبر", "أكتوبر", "نوفمبر", "ديسمبر"],
  },
};

type DateOpts = { day?: "numeric"; month: "short" | "long"; year?: "numeric" };

export function formatDate(iso: string, locale: Locale, opts: DateOpts) {
  const [y, m, d] = iso.split("-").map(Number) as [number, number, number];
  const parts = [opts.day ? String(d) : null, months[locale][opts.month][m - 1], opts.year ? String(y) : null].filter(Boolean);
  return parts.join(" ");
}

/** Only call this after mount; Intl output can differ between server and browser. */
export function formatTime(date: Date, locale: Locale, timeZone: string) {
  void locale;
  return new Intl.DateTimeFormat("en-GB", { hour: "2-digit", minute: "2-digit", hour12: false, timeZone }).format(date);
}
