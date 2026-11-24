"use client";

import { useEffect, useState } from "react";
import { retired as projects } from "@/content/site/projects";
import { useLocale } from "../locale";
import type { L } from "../i18n";
import { PlayShell } from "./Shell";

/**
 * Bixi — "pay" in Somali. A payment link for EVC Plus.
 * A seller makes a link; whoever opens it gets a clean card and one tap to the dialer,
 * with the EVC Plus send-money code already typed: *712*number*amount#
 * (Check the code format with Hormuud before relying on it.)
 */

const c = {
  make: { en: "Make a pay link", so: "Samee link lacag bixin", ar: "أنشئ رابط دفع" },
  name: { en: "Business or your name", so: "Ganacsiga ama magacaaga", ar: "النشاط التجاري أو اسمك" },
  number: { en: "EVC Plus number", so: "Lambarka EVC Plus", ar: "رقم EVC Plus" },
  amount: { en: "Amount ($)", so: "Lacagta ($)", ar: "المبلغ ($)" },
  what: { en: "For (optional)", so: "Waxa loo bixinayo (ikhtiyaari)", ar: "مقابل (اختياري)" },
  copyLink: { en: "Copy link", so: "Koobi link", ar: "نسخ الرابط" },
  copyCode: { en: "Copy code", so: "Koobi koodhka", ar: "نسخ الرمز" },
  copied: { en: "Copied", so: "Waa la koobiyeeyay", ar: "تم النسخ" },
  preview: { en: "What the customer sees", so: "Waxa macmiilku arko", ar: "ما يراه العميل" },
  payTo: { en: "Pay", so: "Bixi", ar: "ادفع إلى" },
  tap: { en: "Tap to pay with EVC Plus", so: "Taabo si aad ugu bixiso EVC Plus", ar: "اضغط للدفع عبر EVC Plus" },
  iphone: {
    en: "On iPhone, copy the code and paste it into the phone app.",
    so: "iPhone-ka, koobi koodhka oo ku dheji app-ka taleefanka.",
    ar: "على iPhone، انسخ الرمز والصقه في تطبيق الهاتف.",
  },
  pin: {
    en: "You'll confirm with your PIN. Nothing is sent through this website.",
    so: "Waxaad ku xaqiijin doontaa PIN-kaaga. Waxba kama gudbaan boggan.",
    ar: "ستؤكد برقمك السري. لا يمر أي شيء عبر هذا الموقع.",
  },
  needs: {
    en: "Add your EVC Plus number and an amount to make the link.",
    so: "Ku dar lambarkaaga EVC Plus iyo lacag si aad u samayso link-ga.",
    ar: "أضف رقم EVC Plus ومبلغاً لإنشاء الرابط.",
  },
  own: { en: "Make your own pay link", so: "Samee link-gaaga", ar: "أنشئ رابطك الخاص" },
} satisfies Record<string, L>;

const digits = (v: string) => v.replace(/\D/g, "");

function PayCard({ name, number, amount, what }: { name: string; number: string; amount: string; what: string }) {
  const { t } = useLocale();
  const [copied, setCopied] = useState(false);
  const code = `*712*${number || "61xxxxxxx"}*${amount || "0"}#`;
  const tel = `tel:${code.replace(/#/g, "%23")}`;
  const ready = number.length >= 7 && Number(amount) > 0;
  return (
    <div className="paycard">
      <div className="paycard-top">
        <span className="paycard-logo" aria-hidden>
          EVC
        </span>
        <span className="paycard-to">
          {t(c.payTo)} <b>{name || "—"}</b>
        </span>
      </div>
      <p className="paycard-amount tabular">${Number(amount || 0).toLocaleString("en-US", {
        minimumFractionDigits: Number(amount) % 1 ? 2 : 0,
        maximumFractionDigits: 2,
      })}</p>
      {what && <p className="paycard-what">{what}</p>}
      <a className="paycard-btn" href={ready ? tel : undefined} aria-disabled={!ready}>
        {t(c.tap)}
      </a>
      <div className="paycard-code">
        <code>{code}</code>
        <button
          type="button"
          onClick={async () => {
            try {
              await navigator.clipboard.writeText(code);
              setCopied(true);
              window.setTimeout(() => setCopied(false), 1500);
            } catch {
              /* ignore */
            }
          }}
        >
          {copied ? t(c.copied) : t(c.copyCode)}
        </button>
      </div>
      <p className="paycard-fine">
        {t(c.pin)} {t(c.iphone)}
      </p>
    </div>
  );
}

export function BixiTool() {
  const { t } = useLocale();
  const project = projects.find((p) => p.slug === "bixi")!;
  const [name, setName] = useState("Hodan's Café");
  const [number, setNumber] = useState("");
  const [amount, setAmount] = useState("3.50");
  const [what, setWhat] = useState("Two coffees");
  const [linkMode, setLinkMode] = useState(false); // opened from a shared link
  const [copied, setCopied] = useState(false);

  // A shared link carries the payment in the URL: ?to=615551234&amt=3.5&name=...&for=...
  useEffect(() => {
    const q = new URLSearchParams(window.location.search);
    if (q.get("to")) {
      setNumber(digits(q.get("to") ?? ""));
      setAmount(q.get("amt") ?? "");
      setName(q.get("name") ?? "");
      setWhat(q.get("for") ?? "");
      setLinkMode(true);
    }
  }, []);

  const link = () => {
    const q = new URLSearchParams({ to: number, amt: amount, name, ...(what ? { for: what } : {}) });
    return `${window.location.origin}/play/evc?${q.toString()}`;
  };

  if (linkMode) {
    return (
      <PlayShell project={project}>
        <div className="bixi bixi-pay">
          <PayCard name={name} number={number} amount={amount} what={what} />
          <a href="/play/evc" className="play-all">
            {t(c.own)} →
          </a>
        </div>
      </PlayShell>
    );
  }

  return (
    <PlayShell project={project}>
      <div className="bixi">
        <form className="bixi-form" onSubmit={(e) => e.preventDefault()}>
          <p className="sub-title">{t(c.make)}</p>
          <label className="field">
            <span>{t(c.name)}</span>
            <input value={name} onChange={(e) => setName(e.target.value)} />
          </label>
          <label className="field">
            <span>{t(c.number)}</span>
            <input
              value={number}
              inputMode="numeric"
              placeholder="61 555 1234"
              onChange={(e) => setNumber(digits(e.target.value).slice(0, 10))}
            />
          </label>
          <div className="grid2">
            <label className="field">
              <span>{t(c.amount)}</span>
              <input value={amount} inputMode="decimal" onChange={(e) => setAmount(e.target.value.replace(/[^\d.]/g, ""))} />
            </label>
            <label className="field">
              <span>{t(c.what)}</span>
              <input value={what} onChange={(e) => setWhat(e.target.value)} />
            </label>
          </div>
          <button
            type="button"
            className="btn btn-solid"
            disabled={number.length < 7 || !(Number(amount) > 0)}
            onClick={async () => {
              try {
                await navigator.clipboard.writeText(link());
                setCopied(true);
                window.setTimeout(() => setCopied(false), 1600);
              } catch {
                /* ignore */
              }
            }}
          >
            {copied ? t(c.copied) : t(c.copyLink)}
          </button>
          {(number.length < 7 || !(Number(amount) > 0)) && <p className="bixi-needs">{t(c.needs)}</p>}
        </form>
        <div className="bixi-preview">
          <p className="sub-title">{t(c.preview)}</p>
          <PayCard name={name} number={number} amount={amount} what={what} />
        </div>
      </div>
    </PlayShell>
  );
}
