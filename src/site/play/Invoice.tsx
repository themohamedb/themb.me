"use client";

import { useEffect, useState } from "react";
import { retired as projects } from "@/content/site/projects";
import { useLocale } from "../locale";
import type { L } from "../i18n";
import { formatDate } from "../format";
import { PlayShell } from "./Shell";

/* ——— money ——— */

const currencies = {
  USD: { sign: "$", digits: 2 },
  SOS: { sign: "Sh.So. ", digits: 0 },
  KES: { sign: "KSh ", digits: 2 },
  ETB: { sign: "Br ", digits: 2 },
  AED: { sign: "AED ", digits: 2 },
  EUR: { sign: "€", digits: 2 },
  GBP: { sign: "£", digits: 2 },
} as const;
type Currency = keyof typeof currencies;

function money(n: number, c: Currency) {
  const { sign, digits } = currencies[c];
  const v = new Intl.NumberFormat("en-US", { minimumFractionDigits: digits, maximumFractionDigits: digits }).format(
    Number.isFinite(n) ? n : 0,
  );
  return `${sign}${v}`;
}

/* ——— the invoice's own language (separate from the site's) ——— */

type InvLang = "en" | "so";
const words: Record<InvLang, Record<string, string>> = {
  en: {
    invoice: "Invoice",
    from: "From",
    to: "Bill to",
    no: "Invoice no.",
    date: "Date",
    due: "Due",
    desc: "Description",
    qty: "Qty",
    price: "Price",
    amount: "Amount",
    subtotal: "Subtotal",
    tax: "Tax",
    discount: "Discount",
    total: "Total",
    payment: "Payment",
    notes: "Notes",
    thanks: "Thank you.",
  },
  so: {
    invoice: "Qaansheeg",
    from: "Ka yimid",
    to: "Loo diray",
    no: "Lambarka",
    date: "Taariikhda",
    due: "Waqtiga bixinta",
    desc: "Sharaxaad",
    qty: "Tirada",
    price: "Qiimaha",
    amount: "Lacagta",
    subtotal: "Wadarta hoose",
    tax: "Canshuur",
    discount: "Qiimo dhimis",
    total: "Wadarta guud",
    payment: "Habka bixinta",
    notes: "Xusuusin",
    thanks: "Mahadsanid.",
  },
};

const methods = {
  evc: { en: "EVC Plus (Hormuud)", so: "EVC Plus (Hormuud)" },
  zaad: { en: "Zaad (Telesom)", so: "Zaad (Telesom)" },
  edahab: { en: "eDahab (Somtel)", so: "eDahab (Somtel)" },
  bank: { en: "Bank transfer", so: "Xawilaad bangi" },
  cash: { en: "Cash", so: "Lacag caddaan" },
} as const;
type Method = keyof typeof methods;

/* ——— form copy, in the site's language ——— */

const f = {
  yourName: { en: "Your name or business", so: "Magacaaga ama ganacsigaaga", ar: "اسمك أو نشاطك التجاري" },
  yourDetail: { en: "Address, phone, email", so: "Cinwaan, taleefan, iimayl", ar: "العنوان، الهاتف، البريد" },
  client: { en: "Client", so: "Macmiilka", ar: "العميل" },
  clientDetail: { en: "Client address or phone", so: "Cinwaanka ama taleefanka macmiilka", ar: "عنوان العميل أو هاتفه" },
  number: { en: "Invoice no.", so: "Lambarka", ar: "رقم الفاتورة" },
  date: { en: "Date", so: "Taariikh", ar: "التاريخ" },
  due: { en: "Due", so: "Bixinta", ar: "الاستحقاق" },
  currency: { en: "Currency", so: "Lacagta", ar: "العملة" },
  lang: { en: "Invoice language", so: "Luqadda qaansheegga", ar: "لغة الفاتورة" },
  items: { en: "Items", so: "Alaabta", ar: "البنود" },
  add: { en: "Add a line", so: "Ku dar sadar", ar: "أضف بنداً" },
  tax: { en: "Tax %", so: "Canshuur %", ar: "ضريبة %" },
  discount: { en: "Discount", so: "Qiimo dhimis", ar: "خصم" },
  method: { en: "Paid with", so: "Lagu bixinayo", ar: "طريقة الدفع" },
  account: { en: "Number or account", so: "Lambar ama akoon", ar: "الرقم أو الحساب" },
  notes: { en: "Notes", so: "Xusuusin", ar: "ملاحظات" },
  print: { en: "Save as PDF", so: "Kaydi PDF", ar: "حفظ PDF" },
  reset: { en: "Start over", so: "Dib u bilow", ar: "ابدأ من جديد" },
  cleared: { en: "Cleared.", so: "Waa la nadiifiyay.", ar: "تم المسح." },
  undo: { en: "Undo", so: "Ka noqo", ar: "تراجع" },
  saved: { en: "Saved in this browser", so: "Waxaa lagu kaydiyay browser-kan", ar: "محفوظ في هذا المتصفح" },
} satisfies Record<string, L>;

/* ——— state ——— */

type Item = { id: number; desc: string; qty: number; price: number };
type Invoice = {
  lang: InvLang;
  currency: Currency;
  number: string;
  date: string;
  due: string;
  fromName: string;
  fromDetail: string;
  toName: string;
  toDetail: string;
  items: Item[];
  tax: number;
  discount: number;
  method: Method;
  account: string;
  notes: string;
};

/** The visitor's own calendar date, not UTC's. */
const iso = (d: Date) =>
  `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;

/** Dates start empty and are filled in the browser, so server and client render the same thing. */
function blank(withDates = false): Invoice {
  const today = new Date();
  const due = new Date(today.getTime() + 14 * 864e5);
  return {
    lang: "en",
    currency: "USD",
    number: "INV-0001",
    date: withDates ? iso(today) : "",
    due: withDates ? iso(due) : "",
    fromName: "Mohamed Bashir",
    fromDetail: "",
    toName: "",
    toDetail: "",
    items: [
      { id: 1, desc: "Product design, onboarding flow", qty: 1, price: 800 },
      { id: 2, desc: "Prototype in code", qty: 12, price: 25 },
    ],
    tax: 0,
    discount: 0,
    method: "evc",
    account: "",
    notes: "",
  };
}

const STORE = "qaansheeg:v1";

export function InvoiceTool() {
  const { t } = useLocale();
  const project = projects.find((p) => p.slug === "invoice")!;
  const [inv, setInv] = useState<Invoice>(() => blank());
  const [ready, setReady] = useState(false);
  const [undo, setUndo] = useState<Invoice | null>(null); // what "Start over" replaced, for a few seconds

  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORE);
      setInv(saved ? { ...blank(true), ...(JSON.parse(saved) as Partial<Invoice>) } : blank(true));
    } catch {
      /* ignore */
    }
    setReady(true);
  }, []);

  useEffect(() => {
    if (!ready) return;
    try {
      localStorage.setItem(STORE, JSON.stringify(inv));
    } catch {
      /* ignore */
    }
  }, [inv, ready]);

  const set = <K extends keyof Invoice>(k: K, v: Invoice[K]) => setInv((x) => ({ ...x, [k]: v }));
  const setItem = (id: number, patch: Partial<Item>) =>
    setInv((x) => ({ ...x, items: x.items.map((it) => (it.id === id ? { ...it, ...patch } : it)) }));

  const subtotal = inv.items.reduce((s, it) => s + it.qty * it.price, 0);
  const tax = (subtotal * inv.tax) / 100;
  const total = Math.max(0, subtotal + tax - inv.discount);
  const w = words[inv.lang];
  const num = (v: string) => (v === "" ? 0 : Number(v));

  return (
    <PlayShell project={project} wide>
      <div className="inv">
        <form className="inv-form" onSubmit={(e) => e.preventDefault()}>
          <div className="seg-row">
            <div className="seg" role="radiogroup" aria-label={t(f.lang)}>
              {(["en", "so"] as const).map((l) => (
                <button key={l} type="button" role="radio" aria-checked={inv.lang === l} onClick={() => set("lang", l)}>
                  {l === "en" ? "English" : "Soomaali"}
                </button>
              ))}
            </div>
            <label className="field field-inline">
              <span>{t(f.currency)}</span>
              <select value={inv.currency} onChange={(e) => set("currency", e.target.value as Currency)}>
                {Object.keys(currencies).map((c) => (
                  <option key={c}>{c}</option>
                ))}
              </select>
            </label>
          </div>

          <fieldset className="grid2">
            <label className="field">
              <span>{t(f.yourName)}</span>
              <input value={inv.fromName} onChange={(e) => set("fromName", e.target.value)} />
            </label>
            <label className="field">
              <span>{t(f.client)}</span>
              <input value={inv.toName} placeholder="Hodan Ali" onChange={(e) => set("toName", e.target.value)} />
            </label>
            <label className="field">
              <span>{t(f.yourDetail)}</span>
              <textarea rows={2} value={inv.fromDetail} onChange={(e) => set("fromDetail", e.target.value)} />
            </label>
            <label className="field">
              <span>{t(f.clientDetail)}</span>
              <textarea rows={2} value={inv.toDetail} onChange={(e) => set("toDetail", e.target.value)} />
            </label>
          </fieldset>

          <fieldset className="grid3">
            <label className="field">
              <span>{t(f.number)}</span>
              <input value={inv.number} onChange={(e) => set("number", e.target.value)} />
            </label>
            <label className="field">
              <span>{t(f.date)}</span>
              <input type="date" value={inv.date} onChange={(e) => set("date", e.target.value)} />
            </label>
            <label className="field">
              <span>{t(f.due)}</span>
              <input type="date" value={inv.due} onChange={(e) => set("due", e.target.value)} />
            </label>
          </fieldset>

          <fieldset>
            <legend className="field-legend">{t(f.items)}</legend>
            <div className="line line-head" aria-hidden>
              <span>{w.desc}</span>
              <span>{w.qty}</span>
              <span>{w.price}</span>
              <span />
            </div>
            <ul className="lines">
              {inv.items.map((it) => (
                <li key={it.id} className="line">
                  <input
                    className="line-desc"
                    value={it.desc}
                    aria-label={w.desc}
                    placeholder={w.desc}
                    onChange={(e) => setItem(it.id, { desc: e.target.value })}
                  />
                  <input
                    className="line-num"
                    type="number"
                    min={0}
                    inputMode="decimal"
                    value={it.qty}
                    aria-label={w.qty}
                    onChange={(e) => setItem(it.id, { qty: num(e.target.value) })}
                  />
                  <input
                    className="line-num"
                    type="number"
                    min={0}
                    step="any"
                    inputMode="decimal"
                    value={it.price}
                    aria-label={w.price}
                    onChange={(e) => setItem(it.id, { price: num(e.target.value) })}
                  />
                  <button
                    type="button"
                    className="line-x"
                    aria-label="Remove"
                    onClick={() => setInv((x) => ({ ...x, items: x.items.filter((i) => i.id !== it.id) }))}
                  >
                    ×
                  </button>
                </li>
              ))}
            </ul>
            <button
              type="button"
              className="add-line"
              onClick={() =>
                setInv((x) => ({ ...x, items: [...x.items, { id: Date.now(), desc: "", qty: 1, price: 0 }] }))
              }
            >
              + {t(f.add)}
            </button>
          </fieldset>

          <fieldset className="grid3">
            <label className="field">
              <span>{t(f.tax)}</span>
              <input type="number" min={0} step="any" value={inv.tax} onChange={(e) => set("tax", num(e.target.value))} />
            </label>
            <label className="field">
              <span>{t(f.discount)}</span>
              <input
                type="number"
                min={0}
                step="any"
                value={inv.discount}
                onChange={(e) => set("discount", num(e.target.value))}
              />
            </label>
            <label className="field">
              <span>{t(f.method)}</span>
              <select value={inv.method} onChange={(e) => set("method", e.target.value as Method)}>
                {(Object.keys(methods) as Method[]).map((m) => (
                  <option key={m} value={m}>
                    {methods[m][inv.lang]}
                  </option>
                ))}
              </select>
            </label>
          </fieldset>

          <fieldset className="grid2">
            <label className="field">
              <span>{t(f.account)}</span>
              <input
                value={inv.account}
                placeholder={inv.method === "bank" ? "IBAN / account" : "61 xxx xxxx"}
                onChange={(e) => set("account", e.target.value)}
              />
            </label>
            <label className="field">
              <span>{t(f.notes)}</span>
              <input value={inv.notes} onChange={(e) => set("notes", e.target.value)} />
            </label>
          </fieldset>

          <div className="inv-actions">
            <button type="button" className="btn btn-solid" onClick={() => window.print()}>
              {t(f.print)}
            </button>
            <button
              type="button"
              className="btn"
              onClick={() => {
                const before = inv;
                setInv(blank(true));
                setUndo(before);
                window.setTimeout(() => setUndo((u) => (u === before ? null : u)), 6000);
              }}
            >
              {t(f.reset)}
            </button>
            {undo ? (
              <span className="inv-saved" role="status">
                {t(f.cleared)}{" "}
                <button type="button" className="link-btn inv-undo" onClick={() => (setInv(undo), setUndo(null))}>
                  {t(f.undo)}
                </button>
              </span>
            ) : (
              <span className="inv-saved">{t(f.saved)}</span>
            )}
          </div>
        </form>

        {/* The paper. Always light, like real paper; this is what prints. */}
        <article className="inv-paper" lang={inv.lang} dir="ltr">
          <header className="inv-top">
            <div>
              <p className="inv-title">{w.invoice}</p>
              <p className="inv-no">{inv.number}</p>
            </div>
            <dl className="inv-dates">
              <div>
                <dt>{w.date}</dt>
                <dd>{inv.date ? formatDate(inv.date, inv.lang, { day: "numeric", month: "long", year: "numeric" }) : "—"}</dd>
              </div>
              <div>
                <dt>{w.due}</dt>
                <dd>{inv.due ? formatDate(inv.due, inv.lang, { day: "numeric", month: "long", year: "numeric" }) : "—"}</dd>
              </div>
            </dl>
          </header>

          <div className="inv-parties">
            <div>
              <p className="inv-label">{w.from}</p>
              <p className="inv-strong">{inv.fromName || "—"}</p>
              <p className="inv-soft">{inv.fromDetail}</p>
            </div>
            <div>
              <p className="inv-label">{w.to}</p>
              <p className="inv-strong">{inv.toName || "—"}</p>
              <p className="inv-soft">{inv.toDetail}</p>
            </div>
          </div>

          <table className="inv-table">
            <thead>
              <tr>
                <th>{w.desc}</th>
                <th>{w.qty}</th>
                <th>{w.price}</th>
                <th>{w.amount}</th>
              </tr>
            </thead>
            <tbody>
              {inv.items.map((it) => (
                <tr key={it.id}>
                  <td>{it.desc || "—"}</td>
                  <td>{it.qty}</td>
                  <td>{money(it.price, inv.currency)}</td>
                  <td>{money(it.qty * it.price, inv.currency)}</td>
                </tr>
              ))}
            </tbody>
          </table>

          <dl className="inv-sum">
            <div>
              <dt>{w.subtotal}</dt>
              <dd>{money(subtotal, inv.currency)}</dd>
            </div>
            {inv.tax > 0 && (
              <div>
                <dt>
                  {w.tax} ({inv.tax}%)
                </dt>
                <dd>{money(tax, inv.currency)}</dd>
              </div>
            )}
            {inv.discount > 0 && (
              <div>
                <dt>{w.discount}</dt>
                <dd>−{money(inv.discount, inv.currency)}</dd>
              </div>
            )}
            <div className="inv-total">
              <dt>{w.total}</dt>
              <dd>{money(total, inv.currency)}</dd>
            </div>
          </dl>

          <footer className="inv-foot">
            <div>
              <p className="inv-label">{w.payment}</p>
              <p>
                {methods[inv.method][inv.lang]}
                {inv.account && <span className="inv-soft"> · {inv.account}</span>}
              </p>
            </div>
            {inv.notes && (
              <div>
                <p className="inv-label">{w.notes}</p>
                <p className="inv-soft">{inv.notes}</p>
              </div>
            )}
            <p className="inv-thanks">{w.thanks}</p>
          </footer>
        </article>
      </div>
    </PlayShell>
  );
}
