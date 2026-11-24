import type { L } from "@/site/i18n";

/** Side projects that live on this site. Each one is a small, working tool. */

export type Project = {
  slug: string;
  href: string;
  name: string; // Somali name
  meaning: L; // what the name means
  blurb: L;
  hue: number;
  glyph: string;
  /** Lives on its own site; opens in a new tab. */
  external?: boolean;
};

/** Real things I've made. */
export const projects: Project[] = [
  {
    slug: "plaininvoice",
    href: "https://invoice.themb.me",
    external: true,
    name: "Plaininvoice",
    meaning: { en: "Invoices without the admin", so: "Qaansheegyo aan dhib lahayn", ar: "فواتير بلا عناء" },
    blurb: {
      en: "Make, preview and download a professional invoice in five small steps. No account, no tracking. Your draft stays in your browser.",
      so: "Samee, eeg oo soo deji qaansheeg xirfad leh shan tallaabo oo yaryar. Akoon looma baahna, lagaama raad-raaco. Qabyadaadu waxay ku jirtaa browser-kaaga.",
      ar: "أنشئ فاتورة احترافية وعاينها ونزّلها في خمس خطوات صغيرة. بلا حساب ولا تتبّع. تبقى مسودتك في متصفحك.",
    },
    hue: 150,
    glyph: "§",
  },
  {
    slug: "hiddo",
    href: "/work/hiddo",
    name: "Hiddo",
    meaning: { en: "A Somali UI library, in progress", so: "Maktabad UI Soomaali ah, socota", ar: "مكتبة واجهات صومالية، قيد العمل" },
    blurb: {
      en: "The open foundation for Somali digital products. Components, Somali words for every label, and a Hijri date picker.",
      so: "Aasaaska furan ee wax-soo-saarka dijitaalka ah ee Soomaaliyeed. Qaybo diyaarsan, erey Soomaali ah calaamad kasta, iyo doorte taariikheed oo Hijri ah.",
      ar: "الأساس المفتوح للمنتجات الرقمية الصومالية. مكوّنات، وكلمات صومالية لكل تسمية، ومنتقي تاريخ هجري.",
    },
    hue: 230,
    glyph: "◆",
  },
  {
    slug: "pocket",
    href: "/play/pocket",
    name: "Pocket",
    meaning: { en: "A mobile wallet prototype", so: "Tijaabo wallet moobayl", ar: "نموذج أولي لمحفظة جوال" },
    blurb: {
      en: "Send money, pay a shop, buy airtime or data, pay a bill, freeze a card. Sample data, no real money. Switch to offline or a new account to see how it copes.",
      so: "Dir lacag, bixi dukaan, iibso hadal ama internet, bixi biil, xir kaar. Xog tusaale ah, lacag dhab ah ma jirto. U beddel internet la'aan ama akoon cusub si aad u aragto sida uu ula tacaalo.",
      ar: "أرسل المال، ادفع لمتجر، اشترِ رصيداً أو بيانات، ادفع فاتورة، جمّد بطاقة. بيانات تجريبية بلا أموال حقيقية. بدّل إلى وضع عدم الاتصال أو حساب جديد لترى كيف يتصرف.",
    },
    hue: 200,
    glyph: "¤",
  },
];

/** Placeholder tools, off the site. Their pages moved to /_retired; kept so the code still builds. */
export const retired: Project[] = [
  {
    slug: "bixi",
    href: "/play/evc",
    name: "Bixi",
    meaning: { en: "Pay · an EVC Plus pay link", so: "Bixi · link lacag bixin EVC Plus", ar: "ادفع · رابط دفع EVC Plus" },
    blurb: {
      en: "A café makes a link, a customer taps it and the dialer opens with the EVC Plus code already typed. Share it anywhere.",
      so: "Maqaaxi ayaa samaysa link, macmiilku wuu taabtaa, taleefanka ayaa furma iyadoo koodhka EVC Plus horay loo qoray.",
      ar: "يُنشئ المقهى رابطاً، يضغطه العميل فيفتح الهاتف ورمز EVC Plus مكتوب مسبقاً.",
    },
    hue: 145,
    glyph: "$",
  },
  {
    slug: "invoice",
    href: "/play/invoice",
    name: "Qaansheeg",
    meaning: { en: "Invoice", so: "Qaansheeg", ar: "فاتورة" },
    blurb: {
      en: "Make a clean invoice in a minute. Dollars or shillings, EVC Plus or bank, English or Somali. Save as PDF.",
      so: "Samee qaansheeg nadiif ah daqiiqad gudaheed. Doollar ama shilin, EVC Plus ama bangi, Ingiriis ama Soomaali.",
      ar: "أنشئ فاتورة أنيقة في دقيقة. دولار أو شلن، EVC Plus أو بنك، إنجليزي أو صومالي. احفظها PDF.",
    },
    hue: 250,
    glyph: "§",
  },
  {
    slug: "focus",
    href: "/play/focus",
    name: "Dadaal",
    meaning: { en: "Diligence · a study timer", so: "Dadaal · saacad waxbarasho", ar: "اجتهاد · مؤقت للدراسة" },
    blurb: {
      en: "For students. Twenty-five minutes on, five off. Counts your sessions for the day.",
      so: "Ardayda. Shan iyo labaatan daqiiqo shaqo, shan nasasho. Wuxuu tiriyaa fadhiyadaada maanta.",
      ar: "للطلاب. خمس وعشرون دقيقة تركيز، وخمس راحة. يعدّ جلساتك اليوم.",
    },
    hue: 150,
    glyph: "◔",
  },
  {
    slug: "maahmaah",
    href: "/play/maahmaah",
    name: "Maahmaah",
    meaning: { en: "Proverb", so: "Maahmaah", ar: "مثل" },
    blurb: {
      en: "Somali proverbs, one card at a time, with what they mean in English.",
      so: "Maahmaahyo Soomaaliyeed, kaar kaar, iyo macnahooda Ingiriisiga.",
      ar: "أمثال صومالية، بطاقة تلو الأخرى، مع معناها بالإنجليزية.",
    },
    hue: 30,
    glyph: "❝",
  },
  {
    slug: "split",
    href: "/play/split",
    name: "Qaybi",
    meaning: { en: "Split · the bill", so: "Qaybi · biilka", ar: "قسّم · الفاتورة" },
    blurb: {
      en: "Dinner with friends? Split the bill, add a tip, round it up.",
      so: "Casho saaxiibo? Qaybi biilka, ku dar bakhshiish, kor u soo koob.",
      ar: "عشاء مع الأصدقاء؟ قسّم الفاتورة وأضف البقشيش.",
    },
    hue: 330,
    glyph: "÷",
  },
  {
    slug: "sawir",
    href: "/draw",
    name: "Sawir",
    meaning: { en: "Picture · a drawing toy", so: "Sawir · ciyaar sawir", ar: "صورة · لعبة رسم" },
    blurb: {
      en: "Seven pens that behave like real ones. Draw something, keep it.",
      so: "Toddoba qalin oo u dhaqma sida kuwa dhabta ah. Wax sawir.",
      ar: "سبعة أقلام تتصرف كالحقيقية. ارسم شيئاً واحتفظ به.",
    },
    hue: 60,
    glyph: "✎",
  },
];
