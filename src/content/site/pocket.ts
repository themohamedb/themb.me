import type { L } from "@/site/i18n";

/**
 * SAMPLE DATA for the Pocket wallet prototype (/play/pocket).
 * Every person, number, merchant, biller and price here is made up.
 */

export type Person = { name: string; phone: string };
export type Merchant = { code: string; name: string };
export type Biller = { id: string; name: L; account: L };
export type Bundle = { id: string; data: string; days: number; price: number };

export type TxKind = "send" | "receive" | "pay" | "airtime" | "bill";
/** `who` is a name, a number, or translated text (a biller). */
export type Tx = { id: string; kind: TxKind; who: L | string; amount: number; at: number; ref: string };

/** Wallets the sample "network" knows about. Phone numbers are the 9 digits after +252. */
export const directory: Person[] = [
  { name: "Amina Yusuf", phone: "615552014" },
  { name: "Hodan Ali", phone: "617784120" },
  { name: "Abdi Warsame", phone: "634410982" },
  { name: "Faarax Nuur", phone: "619003317" },
  { name: "Sahra Jaamac", phone: "771208845" },
  { name: "Cabdullaahi Xasan", phone: "612246690" },
];

export const merchants: Merchant[] = [
  { code: "401122", name: "Hilaac Café" },
  { code: "552310", name: "Daryeel Pharmacy" },
  { code: "380045", name: "Suuq Fresh" },
  { code: "720918", name: "Badweyn Electronics" },
];

export const billers: Biller[] = [
  {
    id: "power",
    name: { en: "Electricity", so: "Koronto", ar: "الكهرباء" },
    account: { en: "Meter number", so: "Lambarka mitirka", ar: "رقم العداد" },
  },
  {
    id: "water",
    name: { en: "Water", so: "Biyo", ar: "المياه" },
    account: { en: "Customer number", so: "Lambarka macmiilka", ar: "رقم العميل" },
  },
  {
    id: "internet",
    name: { en: "Home internet", so: "Internetka guriga", ar: "إنترنت المنزل" },
    account: { en: "Account number", so: "Lambarka akoonka", ar: "رقم الحساب" },
  },
  {
    id: "school",
    name: { en: "School fees", so: "Lacagta dugsiga", ar: "رسوم المدرسة" },
    account: { en: "Student ID", so: "Aqoonsiga ardayga", ar: "رقم الطالب" },
  },
];

export const bundles: Bundle[] = [
  { id: "d1", data: "1 GB", days: 1, price: 0.5 },
  { id: "w3", data: "3 GB", days: 7, price: 2 },
  { id: "m10", data: "10 GB", days: 30, price: 5 },
  { id: "m30", data: "30 GB", days: 30, price: 10 },
];

export const myPhone = "615000777";
export const startingBalance = 248.5;

const hour = 3_600_000;
/** Recent activity, relative to page load so "Today" stays true. */
export function sampleActivity(now: number): Tx[] {
  return [
    { id: "s1", kind: "receive", who: "Hodan Ali", amount: 40, at: now - 2 * hour, ref: "PK7K2Q" },
    { id: "s2", kind: "pay", who: "Hilaac Café", amount: -3.5, at: now - 5 * hour, ref: "PK7J9X" },
    { id: "s3", kind: "airtime", who: "1 GB", amount: -0.5, at: now - 26 * hour, ref: "PK7F1M" },
    { id: "s4", kind: "send", who: "Abdi Warsame", amount: -25, at: now - 30 * hour, ref: "PK7D4P" },
    { id: "s5", kind: "bill", who: billers[0]!.name, amount: -18.2, at: now - 74 * hour, ref: "PK79WC" },
  ];
}
