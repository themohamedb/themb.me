import type { L } from "@/site/i18n";
import type { SketchKind } from "@/site/components/Sketch";

/**
 * SAMPLE CASE STUDIES — the shape is real, the story is a starting point.
 * Every piece of text is { en, so, ar }. If a translation is missing, English shows.
 * Replace the copy with what actually happened, add real numbers to `facts`,
 * and set `draft: false` when a case study is ready to be public.
 */

export type Block =
  | { type: "text"; heading?: L; body: L[] }
  | { type: "compare"; caption: L; before: SketchKind; after: SketchKind }
  | { type: "figure"; caption: L; sketch: SketchKind; wide?: boolean }
  | { type: "screens"; caption: L; items: { src: string; label: L; body: L }[] }
  | { type: "image"; src: string; width: number; height: number; alt: L; caption: L; note?: L; narrow?: boolean }
  | { type: "list"; heading: L; items: L[] }
  | { type: "versions"; items: { tag: string; title: L; body: L; sketch: SketchKind }[] };

export type CaseStudy = {
  slug: string;
  title: L;
  summary: L;
  year: string;
  kind: L;
  hue: number; // folder colour, in oklch hue degrees
  draft: boolean;
  /** A short line under the summary, e.g. what isn't shown yet. */
  notice?: L;
  /** A personal project, listed under "For fun" instead of Work. */
  fun?: boolean;
  /** Template copy, not a real story. Kept here, never shown. */
  sample?: boolean;
  facts: { label: L; value: L }[];
  blocks: Block[];
};

/* Shared labels */
const role = { en: "Role", so: "Doorka", ar: "الدور" };
const team = { en: "Team", so: "Kooxda", ar: "الفريق" };
const platform = { en: "Platform", so: "Madal", ar: "المنصة" };
const shipped = { en: "Shipped", so: "La soo saaray", ar: "الإطلاق" };
const howItWas = { en: "How it was", so: "Sidii ay ahayd", ar: "كيف كان" };
const whatChanged = { en: "What changed", so: "Waxa isbeddelay", ar: "ما الذي تغيّر" };
const howItShipped = { en: "How it shipped", so: "Sida loo soo saaray", ar: "كيف أطلقناه" };
const whatHappened = { en: "What happened", so: "Waxa dhacay", ar: "ماذا حدث" };

const all: CaseStudy[] = [
  {
    slug: "nasiye-redesign",
    title: {
      en: "Redesigning Nasiye, the first time",
      so: "Dib u naqshadaynta Nasiye, markii ugu horreysay",
      ar: "إعادة تصميم Nasiye، المرة الأولى",
    },
    summary: {
      en: "User interviews locally and in the Somali diaspora informed our research, design, and prototyping.",
      so: "Wareysiyada isticmaalayaasha gudaha iyo qurbaha ayaa hagay cilmi-baarista, naqshadaynta iyo tusaalooyinka shaqaynaya.",
      ar: "وجّهت مقابلات المستخدمين محلياً وفي الجالية الصومالية أبحاثنا وتصميمنا ونماذجنا الأولية.",
    },
    year: "2025",
    kind: { en: "Redesign", so: "Dib-u-naqshad", ar: "إعادة تصميم" },
    hue: 250,
    draft: false,
    facts: [
      { label: { en: "Role", so: "Doorka", ar: "الدور" }, value: { en: "Product Development Manager", so: "Maamulaha Horumarinta Wax-soo-saarka", ar: "مدير تطوير المنتجات" } },
      { label: { en: "Scope", so: "Baaxadda", ar: "النطاق" }, value: { en: "Whole app", so: "Barnaamijka oo dhan", ar: "التطبيق كاملاً" } },
      { label: { en: "Platform", so: "Madal", ar: "المنصة" }, value: { en: "Android, iOS", so: "Android, iOS", ar: "Android، iOS" } },
      { label: { en: "From → to", so: "Ka → ilaa", ar: "من ← إلى" }, value: { en: "v1 → v2" } },
    ],
    blocks: [
      {
        type: "image",
        src: "/work/nasiye-before-after.jpg",
        width: 1411,
        height: 1600,
        alt: {
          en: "Two Nasiye home screens. Before: a busy header, a cropped banner and rows of small posters. After: one large featured show with Watch Now, then Continue Watching.",
          so: "Laba shaashadood oo ah bogga hore ee Nasiye. Kahor: madax ciriiri ah, sawir la gooyay iyo safaf sawirro yaryar ah. Kadib: hal barnaamij weyn oo la soo bandhigay oo leh Daawo Hadda, kadibna Sii wad daawashada.",
          ar: "شاشتان رئيسيتان لـ Nasiye. قبل: ترويسة مزدحمة، ولافتة مقصوصة، وصفوف من الملصقات الصغيرة. بعد: عرض مميز كبير مع «شاهد الآن»، ثم «تابع المشاهدة».",
        },
        caption: {
          en: "The home screen, before and after the redesign.",
          so: "Bogga hore, kahor iyo kadib dib-u-naqshadaynta.",
          ar: "الصفحة الرئيسية، قبل إعادة التصميم وبعدها.",
        },
        note: {
          en: "A third version is on the way. It isn't live yet, so it isn't shown here.",
          so: "Nooc saddexaad ayaa soo socda. Weli ma soo bixin, sidaas darteed halkan laguma muujin.",
          ar: "نسخة ثالثة في الطريق. لم تُطلق بعد، لذلك لا تظهر هنا.",
        },
      },
      {
  "type": "text",
  "heading": {
    "en": "Interviews and research",
    "so": "Wareysiyo iyo cilmi-baaris",
    "ar": "المقابلات والبحث"
  },
  "body": [
    {
      "en": "We conducted user interviews with people locally and in the Somali diaspora. We researched their needs and used what we learned to guide the redesign.",
      "so": "Waxaan wareysiyo la yeelannay isticmaalayaal gudaha iyo qurbaha jooga. Waxaan baarnay baahiyahooda, wixii aan barannayna waxaan u adeegsanay hagidda dib-u-naqshadaynta.",
      "ar": "أجرينا مقابلات مع مستخدمين محليين ومن الجالية الصومالية في الخارج. بحثنا احتياجاتهم واستخدمنا ما تعلمناه لتوجيه إعادة التصميم."
    }
  ]
},
      {
  "type": "text",
  "heading": {
    "en": "From research to prototypes",
    "so": "Cilmi-baaris ilaa tusaalooyin shaqaynaya",
    "ar": "من البحث إلى النماذج الأولية"
  },
  "body": [
    {
      "en": "We moved from research into interface design and prototyping. The screens below show examples from the redesign: Live TV, categories, title details, and the kids section.",
      "so": "Cilmi-baarista kadib waxaan u gudubnay naqshadaynta iyo samaynta tusaalooyin shaqaynaya. Shaashadaha hoose waxay muujinayaan tusaalooyin: TV toos ah, qaybaha, faahfaahinta filimka iyo qaybta carruurta.",
      "ar": "انتقلنا من البحث إلى تصميم الواجهات والنماذج الأولية. تعرض الشاشات أدناه أمثلة من إعادة التصميم: البث المباشر والفئات وتفاصيل العمل وقسم الأطفال."
    }
  ]
},
      {
        type: "screens",
        caption: { en: "Some of the new screens.", so: "Qaar ka mid ah shaashadaha cusub.", ar: "بعض الشاشات الجديدة." },
        items: [
          {
            src: "/work/nasiye-v2-live-tv.jpg",
            label: { en: "Live TV", so: "TV toos ah", ar: "البث المباشر" },
            body: {
              en: "Channels sorted into Diini, Sports, Events and more, with search at the top.",
              so: "Kanaalada oo loo kala saaray Diini, Ciyaaraha, Munaasabadaha iyo kuwo kale, iyo raadin kor ah.",
              ar: "قنوات مرتبة حسب الديني والرياضة والفعاليات وغيرها، مع بحث في الأعلى.",
            },
          },
          {
            src: "/work/nasiye-v2-categories.jpg",
            label: { en: "Categories", so: "Qaybaha", ar: "الفئات" },
            body: {
              en: "Everything in one grid, from Diini to football.",
              so: "Wax walba hal shax ayay ku jiraan, laga bilaabo Diini ilaa kubadda cagta.",
              ar: "كل شيء في شبكة واحدة، من الديني إلى كرة القدم.",
            },
          },
          {
            src: "/work/nasiye-v2-title-page.jpg",
            label: { en: "Title page", so: "Bogga filimka", ar: "صفحة العمل" },
            body: {
              en: "Play, download, save or share, then related films below.",
              so: "Daawo, soo deji, kaydi ama la wadaag, kadibna filimaan la xiriira oo hoosta ah.",
              ar: "شغّل أو نزّل أو احفظ أو شارك، ثم أعمال مشابهة في الأسفل.",
            },
          },
          {
            src: "/work/nasiye-v2-kids.jpg",
            label: { en: "Kids", so: "Carruur", ar: "الأطفال" },
            body: {
              en: "A home of their own, with a clear way out.",
              so: "Bog hore oo iyaga u gaar ah, iyo waddo cad oo looga baxo.",
              ar: "صفحة رئيسية خاصة بهم، مع طريقة واضحة للخروج.",
            },
          },
        ],
      },
    ],
  },
  {
    slug: "nasiye-v3",
    notice: {
      en: "These are maps of the new design, not the final screens. The full design is coming soon, in the app.",
      so: "Kuwani waa khariidadda naqshadda cusub, ee ma aha shaashadaha ugu dambeeya. Naqshadda oo dhammaystiran dhawaan ayay app-ka ka soo bixi doontaa.",
      ar: "هذه خرائط للتصميم الجديد، وليست الشاشات النهائية. التصميم الكامل قادم قريباً في التطبيق.",
    },
    title: {
      en: "Nasiye v3: designing it again",
      so: "Nasiye v3: mar kale ayaan naqshadeynay",
      ar: "التصميم من جديد: Nasiye v3",
    },
    summary: {
      en: "The redesign worked, then Nasiye outgrew it. More content, kids, TV and live. This is the second design solution.",
      so: "Dib-u-naqshadayntu way shaqaysay, kadibna Nasiye way ka weynaatay. Barnaamijyo badan, carruur, TV iyo baahin toos ah. Kani waa xalka naqshadeed ee labaad.",
      ar: "نجحت إعادة التصميم، ثم كبرت Nasiye حتى ضاقت بها. محتوى أكثر، أطفال، تلفاز، وبث مباشر. هذا هو الحل التصميمي الثاني.",
    },
    year: "2026",
    kind: { en: "Redesign", so: "Dib-u-naqshad", ar: "إعادة تصميم" },
    hue: 20,
    draft: true,
    facts: [
      { label: { en: "Role", so: "Doorka", ar: "الدور" }, value: { en: "Product lead", so: "Hoggaamiyaha wax-soo-saarka", ar: "قائد المنتج" } },
      { label: { en: "Scope", so: "Baaxadda", ar: "النطاق" }, value: { en: "App, web, TV", so: "App, web, TV", ar: "التطبيق، الويب، التلفاز" } },
      { label: { en: "Team", so: "Kooxda", ar: "الفريق" }, value: { en: "Design, 6 engineers", so: "Naqshad, 6 injineer", ar: "تصميم، 6 مهندسين" } },
      { label: { en: "From → to", so: "Ka → ilaa", ar: "من ← إلى" }, value: { en: "v2 → v3" } },
    ],
    blocks: [
      {
        type: "versions",
        items: [
          {
            tag: "v2",
            title: { en: "Where we were", so: "Halkii aan joognay", ar: "أين كنا" },
            body: {
              en: "Rows worked for a few hundred titles. At a few thousand, every row looked the same.",
              so: "Safafku waxay u shaqeeyeen dhowr boqol oo filim. Markii ay noqdeen kumanaan, saf walba isku mid ayuu u ekaa.",
              ar: "نجحت الصفوف مع بضع مئات من العناوين. مع الآلاف، صارت كل الصفوف متشابهة.",
            },
            sketch: "phone-grid",
          },
          {
            tag: "v3",
            title: { en: "The new solution", so: "Xalka cusub", ar: "الحل الجديد" },
            body: {
              en: "One big featured story at the top, filters you can tap, and a home that changes with the time of day.",
              so: "Hal sheeko weyn oo kor ah, kala-sooc la taabto, iyo bog hore oo isbeddela iyadoo loo eegayo waqtiga maalinta.",
              ar: "قصة مميزة كبيرة في الأعلى، وفلاتر تضغطها، وصفحة رئيسية تتغير حسب وقت اليوم.",
            },
            sketch: "phone-hero",
          },
          {
            tag: "TV",
            title: { en: "Same system, big screen", so: "Isla nidaamka, shaashad weyn", ar: "النظام نفسه، شاشة كبيرة" },
            body: {
              en: "Built from the same parts, so the TV app feels like the phone app from across the room.",
              so: "Waxaa laga dhisay isla qaybaha, si app-ka TV-gu ugu ekaado app-ka taleefanka, xataa marka laga daawado qolka dhinaciisa kale.",
              ar: "مبني من نفس الأجزاء، فيبدو تطبيق التلفاز كتطبيق الهاتف، ولو شاهدته من آخر الغرفة.",
            },
            sketch: "tv",
          },
        ],
      },
      {
        type: "text",
        heading: { en: "Why design it again", so: "Maxaa mar kale loo naqshadeeyay", ar: "لماذا نعيد التصميم" },
        body: [
          {
            en: "Nothing was broken. But the catalogue had grown ten times, we were adding kids' profiles and live events, and the TV app was coming. The v2 structure couldn't hold all of it without turning into a wall of posters.",
            so: "Waxba ma jabnayn. Laakiin maktabadda filimadu toban jeer ayay korodhay, waxaan ku daraynay bogag carruur iyo munaasabado toos ah, app-ka TV-guna wuu soo socday. Qaab-dhismeedka v2 ma qaadi karin intaas oo dhan, isagoo aan noqon darbi sawirro ah.",
            ar: "لم يكن شيء معطلاً. لكن المكتبة كبرت عشر مرات، وكنا نضيف ملفات للأطفال وأحداثاً مباشرة، وتطبيق التلفاز قادم. بنية النسخة الثانية لم تكن تتسع لكل ذلك دون أن تتحول إلى جدار من الملصقات.",
          },
        ],
      },
      {
        type: "compare",
        caption: {
          en: "v2 and v3 side by side. Fewer, bigger choices at the top.",
          so: "v2 iyo v3 oo is garab yaal. Doorashooyin ka yar, kana waaweyn, oo kor ah.",
          ar: "النسختان الثانية والثالثة جنباً إلى جنب. خيارات أقل وأكبر في الأعلى.",
        },
        before: "phone-grid",
        after: "phone-hero",
      },
      {
        type: "list",
        heading: { en: "The principles I wrote down first", so: "Mabaadi'da aan marka hore qoray", ar: "المبادئ التي كتبتها أولاً" },
        items: [
          {
            en: "Show less, but show it bigger.",
            so: "Tus wax yar, laakiin si weyn u tus.",
            ar: "اعرض أقل، لكن اعرضه أكبر.",
          },
          {
            en: "Every screen works in Somali first, and on a slow connection.",
            so: "Shaashad kasta waa inay marka hore Af-Soomaali ku shaqeysaa, kuna shaqeysaa internet gaabis ah.",
            ar: "كل شاشة تعمل بالصومالية أولاً، وعلى اتصال بطيء.",
          },
          {
            en: "One set of parts for phone, web and TV.",
            so: "Qaybo isku mid ah oo loo wada isticmaalo taleefanka, bogga internetka iyo TV-ga.",
            ar: "مجموعة أجزاء واحدة للهاتف والويب والتلفاز.",
          },
        ],
      },
      {
        type: "text",
        heading: { en: "Where it is now", so: "Halka ay hadda marayso", ar: "أين وصل الآن" },
        body: [
          {
            en: "Rolling out screen by screen, starting with home and the player. [Add status and results as they come in.]",
            so: "Waxaa la soo saarayaa shaashad shaashad, laga bilaabo bogga hore iyo shaashadda daawashada. [Ku dar xaaladda iyo natiijooyinka markay yimaadaan.]",
            ar: "يُطرح شاشة تلو الأخرى، بدءاً بالرئيسية والمشغّل. [أضف الحالة والنتائج عند توفرها.]",
          },
        ],
      },
    ],
  },

  /* ——— For fun: things I design because I wish they existed ——— */
  {
    slug: "iqra",
    fun: true,
    title: {
      en: "Iqra, a quieter daily practice",
      so: "Iqra, cibaado maalinle ah oo deggan",
      ar: "اقرأ، وِردٌ يوميّ أهدأ",
    },
    summary: {
      en: "A Quran, du'a and tasbih app, with a ring that counts your dhikr.",
      so: "App Quraan, ducooyin iyo tusbax leh, iyo faraanti tiriya dikrigaaga.",
      ar: "تطبيق للقرآن والأدعية والتسبيح، مع خاتم يعدّ أذكارك.",
    },
    year: "2026",
    kind: { en: "Side project", so: "Mashruuc gaar ah", ar: "مشروع جانبي" },
    hue: 255,
    draft: false,
    facts: [
      { label: { en: "What", so: "Waa maxay", ar: "ما هو" }, value: { en: "iPhone app + ring", so: "App iPhone + faraanti", ar: "تطبيق iPhone + خاتم" } },
      { label: { en: "Status", so: "Xaaladda", ar: "الحالة" }, value: { en: "Concept", so: "Fikrad", ar: "فكرة" } },
      { label: { en: "Tools", so: "Qalabka", ar: "الأدوات" }, value: { en: "Figma" } },
    ],
    blocks: [
      {
        type: "text",
        heading: { en: "Why", so: "Sababta", ar: "لماذا" },
        body: [
          {
            en: "I wanted a Quran app that opens where I stopped reading and otherwise stays out of the way. Iqra has three tabs: Quran, Du'a and Tasbih. The colours come from a masjid in Mogadishu: marble, lapis and gold.",
            so: "Waxaan rabay app Quraan ah oo ka furma meeshii aan akhriska ka joojiyay, intaas ka dibna aan i mashquulin. Iqra waxay leedahay saddex qaybood: Quraan, Duco iyo Tusbax. Midabyadu waxay ka yimaadeen masaajid Muqdisho ku yaal: marmar, buluug iyo dahab.",
            ar: "أردت تطبيقاً للقرآن يفتح حيث توقفتُ عن القراءة، ولا يزاحمني بعد ذلك. في اقرأ ثلاثة أقسام: القرآن، والدعاء، والتسبيح. ألوانه مأخوذة من مسجد في مقديشو: الرخام واللازورد والذهب.",
          },
        ],
      },
      {
        type: "screens",
        caption: { en: "Four of the screens.", so: "Afar ka mid ah shaashadaha.", ar: "أربع من الشاشات." },
        items: [
          {
            src: "/work/iqra-home.jpg",
            label: { en: "Home", so: "Bogga hore", ar: "الرئيسية" },
            body: { en: "Opens on the surah and page where you stopped, with one Resume button.", so: "Waxay ka furantaa suuradda iyo bogga aad ku joogtay, iyo hal badhan oo ah Sii wad.", ar: "يفتح على السورة والصفحة حيث توقفت، بزر واحد للمتابعة." },
          },
          {
            src: "/work/iqra-read.jpg",
            label: { en: "Reading", so: "Akhris", ar: "القراءة" },
            body: { en: "The mushaf page, a translation tab, and recitation underneath.", so: "Bogga Quraanka, qayb turjumaad ah, iyo tilaawadda oo hoosta ku jirta.", ar: "صفحة المصحف، وتبويب للترجمة، والتلاوة في الأسفل." },
          },
          {
            src: "/work/iqra-dua.jpg",
            label: { en: "Du'a", so: "Duco", ar: "الدعاء" },
            body: { en: "Morning, evening, after salah and before sleep.", so: "Subax, fiid, salaadda kadib iyo hurdada kahor.", ar: "الصباح والمساء وبعد الصلاة وقبل النوم." },
          },
          {
            src: "/work/iqra-tasbih.jpg",
            label: { en: "Tasbih", so: "Tusbax", ar: "التسبيح" },
            body: { en: "Tap the circle to count to 33. The week sits underneath.", so: "Taabo goobada si aad u tiriso ilaa 33. Toddobaadka ayaa hoosteeda ku yaal.", ar: "اضغط الدائرة لتعدّ حتى ٣٣. والأسبوع تحتها." },
          },
        ],
      },
      {
        type: "image",
        src: "/work/iqra-ring.jpg",
        width: 360,
        height: 360,
        narrow: true,
        alt: { en: "The Iqra Ring in lapis blue, its small screen showing 033", so: "Faraantiga Iqra oo buluug ah, shaashaddiisa yar oo muujinaysa 033", ar: "خاتم اقرأ باللون اللازوردي، وشاشته الصغيرة تعرض 033" },
        caption: {
          en: "The Iqra Ring. It shows the dhikr you pick in the app, and every press adds to your count.",
          so: "Faraantiga Iqra. Wuxuu muujiyaa dikriga aad app-ka ka doorato, mar kasta oo aad riixdana tirada ayuu kuu kordhiyaa.",
          ar: "خاتم اقرأ. يعرض الذِّكر الذي تختاره في التطبيق، وكل ضغطة تُضاف إلى عدّك.",
        },
        note: { en: "A concept. The ring doesn't exist yet.", so: "Waa fikrad keliya. Faraantigu weli ma jiro.", ar: "فكرة فقط. الخاتم غير موجود بعد." },
      },
    ],
  },
  {
    slug: "wish",
    fun: true,
    title: {
      en: "Wish, the wallet I wish existed",
      so: "Wish, jeebkii lacagta ee aan jeclaan lahaa inuu jiro",
      ar: "المحفظة التي تمنّيت وجودها: Wish",
    },
    summary: {
      en: "Mobile money, redesigned three ways. One job: see, send and understand your money.",
      so: "Lacagta mobilka, oo saddex qaab loo naqshadeeyay. Hal shaqo: arag lacagtaada, dir, oo faham.",
      ar: "المال عبر الجوال بثلاثة تصاميم. مهمة واحدة: أن ترى مالك وترسله وتفهمه.",
    },
    year: "2026",
    kind: { en: "Side project", so: "Mashruuc gaar ah", ar: "مشروع جانبي" },
    hue: 200,
    draft: false,
    facts: [
      { label: { en: "What", so: "Waa maxay", ar: "ما هو" }, value: { en: "iPhone wallet", so: "Jeeb lacageed oo iPhone", ar: "محفظة iPhone" } },
      { label: { en: "Status", so: "Xaaladda", ar: "الحالة" }, value: { en: "Concept", so: "Fikrad", ar: "فكرة" } },
      { label: { en: "Tools", so: "Qalabka", ar: "الأدوات" }, value: { en: "Figma" } },
    ],
    blocks: [
      {
        type: "image",
        src: "/work/wish-compare.jpg",
        width: 1600,
        height: 1138,
        alt: { en: "Three versions of the Wish home screen side by side: white, light green and dark navy", so: "Saddex nooc oo bogga hore ee Wish ah oo is garab yaal: caddaan, cagaar khafiif ah iyo buluug madow", ar: "ثلاث نسخ من شاشة Wish الرئيسية جنباً إلى جنب: أبيض، وأخضر فاتح، وكحلي داكن" },
        caption: {
          en: "Three directions: Quiet Wallet, Everyday Card and Midnight.",
          so: "Saddex qaab: Quiet Wallet, Everyday Card iyo Midnight.",
          ar: "ثلاثة اتجاهات: Quiet Wallet وEveryday Card وMidnight.",
        },
      },
      {
        type: "text",
        heading: { en: "Why", so: "Sababta", ar: "لماذا" },
        body: [
          {
            en: "Mobile money is part of every day here. I wanted a wallet that feels calm: the balance first, then Send, Pay and Top up, then what just happened.",
            so: "Lacagta mobilku waa qayb ka mid ah nolosha maalinlaha ah halkan. Waxaan rabay jeeb deggan: haraaga marka hore, kadib Dir, Bixi iyo Ku shubo, kadibna waxa hadda dhacay.",
            ar: "المال عبر الجوال جزء من كل يوم هنا. أردت محفظة هادئة: الرصيد أولاً، ثم الإرسال والدفع والشحن، ثم ما حدث للتو.",
          },
        ],
      },
      {
        type: "screens",
        caption: { en: "The Quiet Wallet direction, up close.", so: "Qaabka Quiet Wallet, si dhow.", ar: "اتجاه Quiet Wallet عن قرب." },
        items: [
          {
            src: "/work/wish-home.jpg",
            label: { en: "Home", so: "Bogga hore", ar: "الرئيسية" },
            body: { en: "Your balance, three actions, and recent activity.", so: "Haraagaaga, saddex ficil, iyo dhaqdhaqaaqa u dambeeyay.", ar: "رصيدك، وثلاثة إجراءات، وآخر الحركات." },
          },
          {
            src: "/work/wish-send.jpg",
            label: { en: "Send", so: "Dir", ar: "إرسال" },
            body: { en: "Pick a person, type the amount, review before it goes.", so: "Dooro qofka, qor lacagta, oo dib u eeg intaanay bixin.", ar: "اختر الشخص، واكتب المبلغ، وراجِع قبل الإرسال." },
          },
          {
            src: "/work/wish-activity.jpg",
            label: { en: "Activity", so: "Dhaqdhaqaaq", ar: "الحركات" },
            body: { en: "Everything in and out, in one list.", so: "Wax kasta oo soo galay iyo wax kasta oo baxay, hal liis.", ar: "كل ما دخل وخرج، في قائمة واحدة." },
          },
          {
            src: "/work/wish-insights.jpg",
            label: { en: "Insights", so: "Falanqayn", ar: "التحليلات" },
            body: { en: "Money in, money out, and where it went this month.", so: "Lacagta soo gashay, tan baxday, iyo halka ay aaday bishan.", ar: "ما دخل وما خرج، وإلى أين ذهب هذا الشهر." },
          },
        ],
      },
      {
        type: "text",
        heading: { en: "Where it is", so: "Halka ay marayso", ar: "أين وصل" },
        body: [
          {
            en: "A concept in Figma, with a prototype you can click through to send money. Wish isn't a real product.",
            so: "Fikrad ku jirta Figma, oo leh tusaale la taabto oo aad ku tijaabin karto lacag dirid. Wish ma aha wax-soo-saar dhab ah.",
            ar: "فكرة في Figma، مع نموذج أولي يمكنك أن تجرّب فيه إرسال المال. Wish ليس منتجاً حقيقياً.",
          },
        ],
      },
    ],
  },
  {
    slug: "hiddo",
    fun: true,
    title: {
      en: "Hiddo, the first Somali UI library",
      so: "Hiddo, maktabadda UI ee Soomaaliyeed ee ugu horreysa",
      ar: "أول مكتبة واجهات صومالية: Hiddo",
    },
    summary: {
      en: "The open foundation for Somali digital products. I'm preparing v1.",
      so: "Aasaaska furan ee wax-soo-saarka dijitaalka ah ee Soomaaliyeed. Waxaan diyaarinayaa v1.",
      ar: "الأساس المفتوح للمنتجات الرقمية الصومالية. أجهّز الإصدار الأول.",
    },
    notice: {
      en: "Work in progress. What you see here is early inspiration, not the finished library.",
      so: "Shaqo socota. Waxa halkan ku jira waa dhiirigelin hore, ma aha maktabadda dhammaystiran.",
      ar: "قيد العمل. ما تراه هنا إلهام مبكر، وليس المكتبة النهائية.",
    },
    year: "2026",
    kind: { en: "Side project", so: "Mashruuc gaar ah", ar: "مشروع جانبي" },
    hue: 230,
    draft: false,
    facts: [
      { label: { en: "What", so: "Waa maxay", ar: "ما هو" }, value: { en: "UI library", so: "Maktabad UI", ar: "مكتبة واجهات" } },
      { label: { en: "Status", so: "Xaaladda", ar: "الحالة" }, value: { en: "Preparing v1", so: "Diyaarinta v1", ar: "تجهيز الإصدار الأول" } },
      { label: { en: "Tools", so: "Qalabka", ar: "الأدوات" }, value: { en: "Figma" } },
    ],
    blocks: [
      {
        type: "image",
        src: "/work/hiddo-cover.jpg",
        width: 1728,
        height: 1152,
        alt: { en: "The Hiddo cover: the word Hiddo, with bands of blue, red, gold, black with white diamonds, and purple", so: "Jaldiga Hiddo: erayga Hiddo, iyo xariijimo buluug, casaan, dahab, madow oo dheeman cad leh, iyo guduud", ar: "غلاف Hiddo: كلمة Hiddo مع أشرطة بالأزرق والأحمر والذهبي والأسود بمعيّنات بيضاء والبنفسجي" },
        caption: { en: "Hiddo v1, the cover.", so: "Hiddo v1, jaldiga.", ar: "Hiddo v1، الغلاف." },
      },
      {
        type: "text",
        heading: { en: "Why", so: "Sababta", ar: "لماذا" },
        body: [
          {
            en: "I want Somali products to start from here, not be translated at the end. So Hiddo starts with Somali labels, the mobile money people actually use (EVC Plus, Zaad, Sahal, e-Dahab), and dates in both the Gregorian and Hijri calendars.",
            so: "Waxaan rabaa in wax-soo-saarka Soomaaliyeed uu halkan ka bilaabmo, ee aanu ahaan wax dhammaadka la turjumo. Sidaas darteed Hiddo waxay ku bilaabataa calaamado Soomaali ah, lacagta mobilka ee dadku isticmaalaan (EVC Plus, Zaad, Sahal, e-Dahab), iyo taariikhda Miilaadiga iyo Hijriga labadaba.",
            ar: "أريد أن تبدأ المنتجات الصومالية من هنا، لا أن تُترجم في النهاية. لذلك يبدأ Hiddo بتسميات صومالية، والمحافظ التي يستخدمها الناس فعلاً (EVC Plus وZaad وSahal وe-Dahab)، والتاريخ بالتقويمين الميلادي والهجري.",
          },
        ],
      },
      {
        type: "image",
        src: "/work/hiddo-words.jpg",
        width: 1075,
        height: 1400,
        alt: { en: "A grid of short Somali words for app labels, like Guri for Home and Raadi for Search, each marked ready or test", so: "Shax ereyo Soomaali ah oo gaagaaban oo loogu talagalay calaamadaha app-ka, sida Guri iyo Raadi, mid walba waxaa lagu calaamadeeyay diyaar ama tijaabo", ar: "شبكة من كلمات صومالية قصيرة لتسميات التطبيقات، مثل Guri للرئيسية وRaadi للبحث، كل منها موسومة جاهزة أو قيد الاختبار" },
        caption: {
          en: "Erayo gaaban, short words. One word for each label, from Somali every generation already speaks.",
          so: "Erayo gaaban. Hal erey calaamad kasta, oo laga soo qaaday Af-Soomaaliga jiil walba yaqaan.",
          ar: "Erayo gaaban، كلمات قصيرة. كلمة واحدة لكل تسمية، من صومالية يعرفها كل جيل.",
        },
        note: {
          en: "A word marked “test” ships only after 8 of 10 people get it right in three age groups: 55+, 30–50 and 16–25.",
          so: "Erey lagu calaamadeeyay “test” lama isticmaalo ilaa 8 ka mid ah 10 qof ay si sax ah u fahmaan, saddex koox oo da' ah: 55+, 30–50 iyo 16–25.",
          ar: "الكلمة الموسومة “test” لا تُعتمد إلا بعد أن يفهمها 8 من كل 10 أشخاص في ثلاث فئات عمرية: 55+ و30–50 و16–25.",
        },
      },
      {
        type: "image",
        src: "/work/hiddo-sheet.jpg",
        width: 908,
        height: 868,
        narrow: true,
        alt: { en: "A bottom sheet titled Dooro halka laga bixinayo, listing EVC Plus, Zaad, Sahal and e-Dahab", so: "Xaashi hoose oo cinwaankeedu yahay Dooro halka laga bixinayo, oo ay ku qoran yihiin EVC Plus, Zaad, Sahal iyo e-Dahab", ar: "لوحة سفلية بعنوان Dooro halka laga bixinayo تعرض EVC Plus وZaad وSahal وe-Dahab" },
        caption: { en: "Choosing where to pay from, with the wallets people use.", so: "Doorashada halka laga bixinayo, iyadoo la adeegsanayo adeegyada lacagta mobilka ee dadku isticmaalaan.", ar: "اختيار مصدر الدفع، من المحافظ التي يستخدمها الناس." },
      },
      {
        type: "image",
        src: "/work/hiddo-date.jpg",
        width: 720,
        height: 1000,
        narrow: true,
        alt: { en: "A date picker for Oktoobar 2026, with the Hijri date under every day", so: "Doorte taariikheed Oktoobar 2026, taariikhda Hijriga oo maalin kasta hoos ugu qoran", ar: "منتقي تاريخ لشهر أكتوبر 2026، مع التاريخ الهجري تحت كل يوم" },
        caption: { en: "One date picker for both calendars. Friday is marked, and Maanta takes you back to today.", so: "Hal doorte taariikheed labada kalandar. Jimcaha waa la calaamadeeyay, Maantana waxay kugu celisaa maanta.", ar: "منتقي تاريخ واحد للتقويمين. الجمعة مميّزة، وزر Maanta يعيدك إلى اليوم." },
      },
    ],
  },
];

/** Everything that's shown on the site: work first, then the fun projects. */
export const work: CaseStudy[] = all.filter((c) => !c.sample);

export function getCase(slug: string) {
  return work.find((c) => c.slug === slug);
}
