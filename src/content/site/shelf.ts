/**
 * The shelf: what I'm reading. Newest first.
 *
 * h       spine height, 0.8–1 (share of the tallest book)
 * w       thickness in px on the shelf
 * hue     spine colour (oklch hue); `light` gives a cream spine with dark type
 * spine   optional shorter title for the spine
 * img     the real cover, in /public/shelf. Without one, a procedural cover is drawn.
 * cover   the procedural cover design: band · circle · lines · split · dots
 */

import type { L } from "@/site/i18n";

export type Cover = "band" | "circle" | "lines" | "split" | "dots";

export type Book = {
  title: string;
  author: string;
  status: "reading" | "read";
  year: number;
  pages: number;
  hue: number;
  light?: boolean;
  img?: string;
  spine?: string; // a shorter title for the spine
  ratio?: number; // cover width ÷ height, when it differs from the default 0.68
  cover: Cover;
  h: number;
  w: number;
  note: string | L;
};

export const shelf: Book[] = [
  {
    title: "Outliers",
    author: "Malcolm Gladwell",
    status: "reading",
    year: 2008,
    pages: 309,
    hue: 75,
    light: true,
    img: "/shelf/outliers.jpg",
    cover: "band",
    h: 0.94,
    w: 30,
    note: {
      en: "The story of success: why some people do so much better than others, and how much of it is timing, practice and where you start.",
      so: "Sheekada guusha: sababta dadka qaar ay uga guulaystaan kuwa kale, iyo inta ay ka qayb qaataan waqtiga, tababarka iyo halka aad ka bilowdo.",
      ar: "قصة النجاح: لماذا يتفوّق بعض الناس على غيرهم، وكم يعود ذلك إلى التوقيت والتمرين ونقطة البداية.",
    },
  },
  {
    title: "How Will You Measure Your Life?",
    author: "Clayton M. Christensen",
    spine: "Measure Your Life",
    status: "reading",
    year: 2012,
    pages: 240,
    hue: 25,
    light: true,
    img: "/shelf/measure-your-life.jpg",
    cover: "band",
    h: 0.9,
    w: 26,
    note: {
      en: "Business theory turned on your own life: career, family, and staying honest.",
      so: "Aragtiyaha ganacsiga oo lagu dabaqay noloshaada: shaqada, qoyska, iyo daacadnimada.",
      ar: "نظريات الأعمال مطبّقةً على حياتك: المسيرة المهنية، والأسرة، والبقاء صادقاً مع نفسك.",
    },
  },
  {
    title: "The Artist’s Way",
    author: "Julia Cameron",
    spine: "The Artist's Way",
    status: "reading",
    year: 1992,
    pages: 272,
    hue: 85,
    light: true,
    img: "/shelf/artists-way.jpg",
    ratio: 0.8,
    cover: "band",
    h: 1,
    w: 32,
    note: {
      en: "A spiritual path to higher creativity. Morning pages, every day.",
      so: "Waddo ruuxi ah oo loo maro hal-abuur sare. Bogagga subaxa, maalin kasta.",
      ar: "طريق روحي إلى إبداع أعمق. صفحات الصباح، كل يوم.",
    },
  },
];
