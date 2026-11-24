"use client";

import { useEffect, useRef, useState } from "react";
import { projects } from "@/content/site/projects";
import {
  billers,
  bundles,
  directory,
  merchants,
  myPhone,
  sampleActivity,
  startingBalance,
  type Tx,
  type TxKind,
} from "@/content/site/pocket";
import { useLocale } from "../locale";
import type { L } from "../i18n";
import { PlayShell } from "./Shell";

/** Pocket — a mobile wallet prototype. Everything runs on sample data in the browser. */

const c = {
  mode: { en: "Try the account as", so: "U tijaabi akoonka sidii", ar: "جرّب الحساب كـ" },
  normal: { en: "Everyday", so: "Caadi", ar: "عادي" },
  fresh: { en: "New account", so: "Akoon cusub", ar: "حساب جديد" },
  offline: { en: "Offline", so: "Internet la'aan", ar: "بلا اتصال" },
  unverified: { en: "Not verified", so: "Aan la xaqiijin", ar: "غير موثّق" },
  hint: {
    en: "Sample data only. No real money moves. The PIN is 1234.",
    so: "Xog tusaale ah oo keliya. Lacag dhab ah ma dhaqaaqdo. PIN-ku waa 1234.",
    ar: "بيانات تجريبية فقط. لا تتحرك أموال حقيقية. الرمز السري 1234.",
  },

  balance: { en: "Balance", so: "Haraaga", ar: "الرصيد" },
  hide: { en: "Hide balance", so: "Qari haraaga", ar: "إخفاء الرصيد" },
  show: { en: "Show balance", so: "Tus haraaga", ar: "إظهار الرصيد" },
  send: { en: "Send", so: "Dir", ar: "إرسال" },
  pay: { en: "Pay", so: "Bixi", ar: "ادفع" },
  airtime: { en: "Airtime", so: "Hadal", ar: "رصيد" },
  bills: { en: "Bills", so: "Biilal", ar: "فواتير" },
  card: { en: "Card", so: "Kaar", ar: "البطاقة" },
  active: { en: "Active", so: "Shaqaynaya", ar: "مفعّلة" },
  frozen: { en: "Frozen", so: "Xiran", ar: "مجمّدة" },
  recent: { en: "Recent", so: "Dhawaan", ar: "الأحدث" },
  today: { en: "Today", so: "Maanta", ar: "اليوم" },
  yesterday: { en: "Yesterday", so: "Shalay", ar: "أمس" },
  emptyTitle: { en: "No activity yet", so: "Wax dhaqdhaqaaq ah weli ma jiro", ar: "لا يوجد نشاط بعد" },
  emptyBody: {
    en: "Money you send, receive or pay shows up here. To add money, give cash to any agent and they'll deposit it to your number.",
    so: "Lacagta aad dirto, hesho ama bixiso halkan ayay ka muuqataa. Si aad lacag u dhigto, lacag caddaan ah sii wakiil kasta, wuxuu ku shubayaa lambarkaaga.",
    ar: "تظهر هنا الأموال التي ترسلها أو تستلمها أو تدفعها. لإضافة المال، سلّم نقداً لأي وكيل وسيودعه في رقمك.",
  },
  offlineNote: {
    en: "You're offline. This balance is from your last connection. Paying and sending come back when you reconnect.",
    so: "Internet ma haysid. Haraagani waa kii xiriirkii ugu dambeeyay. Bixinta iyo dirista way soo laabanayaan marka aad dib u xiranto.",
    ar: "أنت غير متصل. هذا الرصيد من آخر اتصال. يعود الدفع والإرسال عند إعادة الاتصال.",
  },
  unverifiedNote: {
    en: "We're checking your ID. You can receive money now. Sending and paying open once the check is done, usually within a day.",
    so: "Aqoonsigaaga ayaa la hubinayaa. Hadda lacag waad heli kartaa. Dirista iyo bixintu waxay furmayaan marka hubintu dhammaato, badanaa hal maalin gudaheed.",
    ar: "نراجع هويتك. يمكنك استلام المال الآن. يُفتح الإرسال والدفع بعد انتهاء المراجعة، عادةً خلال يوم.",
  },
  back: { en: "Back", so: "Dib", ar: "رجوع" },

  kSend: { en: "Sent", so: "La diray", ar: "مُرسَل" },
  kReceive: { en: "Received", so: "La helay", ar: "مُستلَم" },
  kPay: { en: "Paid", so: "La bixiyay", ar: "مدفوع" },
  kAirtime: { en: "Airtime & data", so: "Hadal & internet", ar: "رصيد وبيانات" },
  kBill: { en: "Bill", so: "Biil", ar: "فاتورة" },

  sendTitle: { en: "Send money", so: "Dir lacag", ar: "إرسال المال" },
  payTitle: { en: "Pay a shop", so: "Bixi dukaan", ar: "ادفع لمتجر" },
  airtimeTitle: { en: "Airtime & data", so: "Hadal & internet", ar: "رصيد وبيانات" },
  billTitle: { en: "Pay a bill", so: "Bixi biil", ar: "ادفع فاتورة" },

  phone: { en: "Phone number", so: "Lambarka taleefanka", ar: "رقم الهاتف" },
  people: { en: "People you've paid", so: "Dadkii aad bixisay", ar: "أشخاص دفعت لهم" },
  noWallet: {
    en: "No wallet on this number. Check it, or try another.",
    so: "Lambarkan wallet ma laha. Hubi, ama isku day mid kale.",
    ar: "لا توجد محفظة على هذا الرقم. تحقّق منه أو جرّب رقماً آخر.",
  },
  ownNumber: { en: "That's your own number.", so: "Kaasi waa lambarkaaga.", ar: "هذا رقمك أنت." },
  badPhone: {
    en: "Somali mobile numbers have 9 digits and start with 6 or 7.",
    so: "Lambarrada Soomaaliya waa 9 god, waxayna ka bilaabmaan 6 ama 7.",
    ar: "أرقام الجوال الصومالية من 9 أرقام وتبدأ بـ 6 أو 7.",
  },
  amount: { en: "Amount", so: "Lacagta", ar: "المبلغ" },
  tooMuch: { en: "More than your balance of", so: "Wuu ka badan yahay haraagaaga oo ah", ar: "أكثر من رصيدك البالغ" },
  shopCode: { en: "Shop code", so: "Koodhka dukaanka", ar: "رمز المتجر" },
  shopCodeHelp: {
    en: "6 digits, on the sticker at the till.",
    so: "6 god, waxay ku qoran tahay warqadda miiska lacagta.",
    ar: "6 أرقام، على الملصق عند الصندوق.",
  },
  noShop: {
    en: "No shop with this code. Ask the shop to show you their sticker.",
    so: "Dukaan koodhkan leh ma jiro. Weydii dukaanka inay ku tusaan warqaddooda.",
    ar: "لا يوجد متجر بهذا الرمز. اطلب من المتجر أن يريك الملصق.",
  },
  forWhom: { en: "For", so: "Loogu talagalay", ar: "لـ" },
  mine: { en: "My number", so: "Lambarkayga", ar: "رقمي" },
  other: { en: "Someone else", so: "Qof kale", ar: "شخص آخر" },
  airtimeTab: { en: "Airtime", so: "Hadal", ar: "رصيد" },
  dataTab: { en: "Data", so: "Internet", ar: "بيانات" },
  days: { en: "days", so: "maalmood", ar: "أيام" },
  day: { en: "day", so: "maalin", ar: "يوم" },
  biller: { en: "Who are you paying?", so: "Yaad bixinaysaa?", ar: "لمن تدفع؟" },
  review: { en: "Review", so: "Hubi", ar: "مراجعة" },

  to: { en: "To", so: "Loo diray", ar: "إلى" },
  shop: { en: "Shop", so: "Dukaan", ar: "المتجر" },
  fee: { en: "Fee", so: "Khidmad", ar: "الرسوم" },
  free: { en: "Free", so: "Bilaash", ar: "مجاناً" },
  after: { en: "Balance after", so: "Haraaga kadib", ar: "الرصيد بعدها" },
  pinTo: { en: "Enter your PIN to pay", so: "Geli PIN-kaaga si aad u bixiso", ar: "أدخل رمزك السري لدفع" },
  wrongPin: { en: "Wrong PIN. Try again.", so: "PIN-ku waa khalad. Isku day mar kale.", ar: "رمز خاطئ. حاول مرة أخرى." },
  working: { en: "Confirming…", so: "Waa la xaqiijinayaa…", ar: "جارٍ التأكيد…" },
  del: { en: "Delete", so: "Tirtir", ar: "حذف" },
  blockedOffline: {
    en: "You're offline. Reconnect to continue.",
    so: "Internet ma haysid. Dib u xirmo si aad u sii wadato.",
    ar: "أنت غير متصل. أعد الاتصال للمتابعة.",
  },
  blockedUnverified: {
    en: "Sending and paying open once your ID check is done.",
    so: "Dirista iyo bixintu waxay furmayaan marka hubinta aqoonsigu dhammaato.",
    ar: "يُفتح الإرسال والدفع بعد انتهاء مراجعة هويتك.",
  },

  doneSend: { en: "Sent", so: "Waa la diray", ar: "تم الإرسال" },
  donePay: { en: "Paid", so: "Waa la bixiyay", ar: "تم الدفع" },
  doneAirtime: { en: "Topped up", so: "Waa la shubay", ar: "تم الشحن" },
  doneBill: { en: "Bill paid", so: "Biilka waa la bixiyay", ar: "تم دفع الفاتورة" },
  ref: { en: "Reference", so: "Tixraac", ar: "المرجع" },
  done: { en: "Done", so: "Dhammaad", ar: "تم" },
  copy: { en: "Copy receipt", so: "Koobi rasiidka", ar: "نسخ الإيصال" },
  copied: { en: "Copied", so: "Waa la koobiyay", ar: "تم النسخ" },

  cardTitle: { en: "Your card", so: "Kaarkaaga", ar: "بطاقتك" },
  virtual: { en: "Virtual debit", so: "Kaar dijitaal ah", ar: "بطاقة خصم افتراضية" },
  freeze: { en: "Freeze card", so: "Xir kaarka", ar: "تجميد البطاقة" },
  freezeHelp: {
    en: "Stops new payments. Turn it back on any time.",
    so: "Wuxuu joojiyaa bixinta cusub. Dib u shid mar kasta.",
    ar: "يوقف المدفوعات الجديدة. أعد تشغيلها متى شئت.",
  },
  frozenToast: { en: "Card frozen.", so: "Kaarka waa la xiray.", ar: "تم تجميد البطاقة." },
  unfrozenToast: { en: "Card is on.", so: "Kaarku wuu shaqaynayaa.", ar: "البطاقة تعمل." },
  undo: { en: "Undo", so: "Ka noqo", ar: "تراجع" },
  limit: { en: "Daily limit", so: "Xadka maalinlaha", ar: "الحد اليومي" },
  spent: { en: "Paid this week", so: "La bixiyay toddobaadkan", ar: "المدفوع هذا الأسبوع" },
} satisfies Record<string, L>;

type Mode = "normal" | "fresh" | "offline" | "unverified";
type Flow = Exclude<TxKind, "receive">;
type Screen = { name: "home" } | { name: "card" } | { name: "flow"; flow: Flow };
/** What a form hands to the review step. */
type Draft = { kind: Flow; who: L | string; detail: string; amount: number };

const money = (n: number) =>
  "$" + new Intl.NumberFormat("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 }).format(n);
const fmtPhone = (p: string) => `+252 ${p.slice(0, 2)} ${p.slice(2, 5)} ${p.slice(5)}`;
/** Accepts 0615…, +252 61…, 61… and spaces; returns digits after the country code. */
const digits = (v: string) => v.replace(/\D/g, "").replace(/^252/, "").replace(/^0/, "").slice(0, 9);
const validPhone = (p: string) => /^[67]\d{8}$/.test(p);
const newRef = () => "PK" + Math.random().toString(36).slice(2, 6).toUpperCase();

const kindLabel: Record<TxKind, L> = {
  send: c.kSend,
  receive: c.kReceive,
  pay: c.kPay,
  airtime: c.kAirtime,
  bill: c.kBill,
};
const flowTitle: Record<Flow, L> = { send: c.sendTitle, pay: c.payTitle, airtime: c.airtimeTitle, bill: c.billTitle };
const doneTitle: Record<Flow, L> = { send: c.doneSend, pay: c.donePay, airtime: c.doneAirtime, bill: c.doneBill };

export function PocketTool() {
  const { t } = useLocale();
  const project = projects.find((p) => p.slug === "pocket")!;
  const [mode, setMode] = useState<Mode>("normal");

  return (
    <PlayShell project={project}>
      <div className="pocket">
        <div className="field">
          <span id="pocket-mode">{t(c.mode)}</span>
          <div className="seg pocket-modes" role="radiogroup" aria-labelledby="pocket-mode">
            {(["normal", "fresh", "offline", "unverified"] as Mode[]).map((m) => (
              <button key={m} type="button" role="radio" aria-checked={mode === m} onClick={() => setMode(m)}>
                {t(c[m])}
              </button>
            ))}
          </div>
        </div>
        {/* Keyed by mode so each account starts clean. */}
        <Phone key={mode} mode={mode} />
        <p className="pocket-hint">{t(c.hint)}</p>
      </div>
    </PlayShell>
  );
}

function Phone({ mode }: { mode: Mode }) {
  const { t } = useLocale();
  const [now] = useState(() => Date.now());
  const [balance, setBalance] = useState(mode === "fresh" ? 0 : startingBalance);
  const [activity, setActivity] = useState<Tx[]>(() => (mode === "fresh" ? [] : sampleActivity(now)));
  const [screen, setScreen] = useState<Screen>({ name: "home" });
  const [hidden, setHidden] = useState(false);
  const [frozen, setFrozen] = useState(false);
  const [toast, setToast] = useState<{ text: L; undo?: () => void } | null>(null);
  const body = useRef<HTMLDivElement>(null);

  useEffect(() => {
    body.current?.scrollTo({ top: 0 });
  }, [screen]);

  useEffect(() => {
    if (!toast) return;
    const id = window.setTimeout(() => setToast(null), 5000);
    return () => window.clearTimeout(id);
  }, [toast]);

  const blocked: L | null =
    mode === "offline" ? c.blockedOffline : mode === "unverified" ? c.blockedUnverified : null;

  const commit = (d: Draft): Tx => {
    const tx: Tx = { id: newRef(), kind: d.kind, who: d.who, amount: -d.amount, at: Date.now(), ref: newRef() };
    setBalance((b) => Math.round((b - d.amount) * 100) / 100);
    setActivity((a) => [tx, ...a]);
    return tx;
  };

  const setFreeze = (next: boolean) => {
    setFrozen(next);
    setToast({ text: next ? c.frozenToast : c.unfrozenToast, undo: () => setFrozen(!next) });
  };

  return (
    <div className="pocket-phone">
      <div className="pocket-screen" ref={body}>
        {screen.name === "home" && (
          <Home
            mode={mode}
            now={now}
            balance={balance}
            hidden={hidden}
            onHide={() => setHidden((h) => !h)}
            activity={activity}
            frozen={frozen}
            go={setScreen}
          />
        )}
        {screen.name === "flow" && (
          <FlowScreen
            key={screen.flow}
            flow={screen.flow}
            balance={balance}
            blocked={blocked}
            onCommit={commit}
            onExit={() => setScreen({ name: "home" })}
          />
        )}
        {screen.name === "card" && (
          <CardScreen
            frozen={frozen}
            onFreeze={setFreeze}
            activity={activity}
            now={now}
            onBack={() => setScreen({ name: "home" })}
          />
        )}
      </div>
      {toast && (
        <div className="pocket-toast" role="status">
          <span>{t(toast.text)}</span>
          {toast.undo && (
            <button
              type="button"
              onClick={() => {
                toast.undo?.();
                setToast(null);
              }}
            >
              {t(c.undo)}
            </button>
          )}
        </div>
      )}
    </div>
  );
}

/* ——— home ——— */

function Home({
  mode,
  now,
  balance,
  hidden,
  onHide,
  activity,
  frozen,
  go,
}: {
  mode: Mode;
  now: number;
  balance: number;
  hidden: boolean;
  onHide: () => void;
  activity: Tx[];
  frozen: boolean;
  go: (s: Screen) => void;
}) {
  const { t } = useLocale();
  const actions: { flow: Flow; label: L; icon: React.ReactNode }[] = [
    { flow: "send", label: c.send, icon: <IconSend /> },
    { flow: "pay", label: c.pay, icon: <IconShop /> },
    { flow: "airtime", label: c.airtime, icon: <IconSignal /> },
    { flow: "bill", label: c.bills, icon: <IconBill /> },
  ];

  return (
    <div className="pocket-home">
      <section className="pocket-balance" aria-label={t(c.balance)}>
        <div className="pocket-balance-top">
          <span>{t(c.balance)}</span>
          <button type="button" className="pocket-icon-btn" onClick={onHide} aria-label={t(hidden ? c.show : c.hide)}>
            {hidden ? <IconEyeOff /> : <IconEye />}
          </button>
        </div>
        <p className="pocket-amount tabular" dir="ltr">
          {hidden ? "$•••••" : money(balance)}
        </p>
        <p className="pocket-number tabular" dir="ltr">
          {fmtPhone(myPhone)}
        </p>
      </section>

      {mode === "offline" && <p className="pocket-note">{t(c.offlineNote)}</p>}
      {mode === "unverified" && <p className="pocket-note">{t(c.unverifiedNote)}</p>}

      <nav className="pocket-actions">
        {actions.map((a) => (
          <button key={a.flow} type="button" onClick={() => go({ name: "flow", flow: a.flow })}>
            <span className="pocket-action-icon" aria-hidden>
              {a.icon}
            </span>
            {t(a.label)}
          </button>
        ))}
      </nav>

      <button type="button" className="pocket-card-row" onClick={() => go({ name: "card" })}>
        <span className="pocket-mini-card" aria-hidden />
        <span className="pocket-card-row-text">
          <span>
            {t(c.card)} <span className="tabular" dir="ltr">•• 4821</span>
          </span>
          <span className={frozen ? "is-frozen" : ""}>{t(frozen ? c.frozen : c.active)}</span>
        </span>
        <span className="row-arrow" aria-hidden>
          →
        </span>
      </button>

      <section>
        <h2 className="pocket-h2">{t(c.recent)}</h2>
        {activity.length === 0 ? (
          <div className="pocket-empty">
            <p className="pocket-empty-title">{t(c.emptyTitle)}</p>
            <p>{t(c.emptyBody)}</p>
          </div>
        ) : (
          <ul className="pocket-list">
            {activity.map((tx) => (
              <TxRow key={tx.id} tx={tx} now={now} />
            ))}
          </ul>
        )}
      </section>
    </div>
  );
}

function TxRow({ tx, now }: { tx: Tx; now: number }) {
  const { t } = useLocale();
  return (
    <li className="pocket-tx" data-kind={tx.kind}>
      <span className="pocket-tx-icon" aria-hidden>
        {tx.amount > 0 ? "↓" : "↑"}
      </span>
      <span className="pocket-tx-text">
        <span dir="auto">{t(tx.who)}</span>
        <span>
          {t(kindLabel[tx.kind])} · <When at={tx.at} now={now} />
        </span>
      </span>
      <span className={`pocket-tx-amount tabular ${tx.amount > 0 ? "is-in" : ""}`} dir="ltr">
        {tx.amount > 0 ? "+" : "−"}
        {money(Math.abs(tx.amount))}
      </span>
    </li>
  );
}

function When({ at, now }: { at: number; now: number }) {
  const { t } = useLocale();
  const d = new Date(at);
  const startOfToday = new Date(now).setHours(0, 0, 0, 0);
  const time = d.toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit" });
  const day =
    at >= startOfToday
      ? t(c.today)
      : at >= startOfToday - 86_400_000
        ? t(c.yesterday)
        : d.toLocaleDateString("en-GB", { day: "numeric", month: "short" });
  return (
    <span className="tabular">
      <bdi>{day}</bdi> <bdi>{time}</bdi>
    </span>
  );
}

/* ——— flows: details → review + PIN → done ——— */

function FlowScreen({
  flow,
  balance,
  blocked,
  onCommit,
  onExit,
}: {
  flow: Flow;
  balance: number;
  blocked: L | null;
  onCommit: (d: Draft) => Tx;
  onExit: () => void;
}) {
  const { t } = useLocale();
  const [draft, setDraft] = useState<Draft | null>(null);
  const [step, setStep] = useState<"details" | "review" | "done">("details");
  const [tx, setTx] = useState<Tx | null>(null);

  if (step === "done" && tx && draft) return <Done draft={draft} tx={tx} onDone={onExit} />;

  const back = step === "review" ? () => setStep("details") : onExit;
  const formProps = {
    balance,
    blocked,
    onReady: (d: Draft) => {
      setDraft(d);
      setStep("review");
    },
  };

  return (
    <div className="pocket-flow">
      <TopBar title={t(flowTitle[flow])} onBack={back} />
      {/* Stays mounted during review so Back returns to a filled-in form. */}
      <div hidden={step !== "details"}>
        {flow === "send" && <SendForm {...formProps} />}
        {flow === "pay" && <PayForm {...formProps} />}
        {flow === "airtime" && <AirtimeForm {...formProps} />}
        {flow === "bill" && <BillForm {...formProps} />}
      </div>
      {step === "review" && draft && (
        <Review
          draft={draft}
          balance={balance}
          onConfirmed={() => {
            setTx(onCommit(draft));
            setStep("done");
          }}
        />
      )}
    </div>
  );
}

function TopBar({ title, onBack }: { title: string; onBack: () => void }) {
  const { t } = useLocale();
  return (
    <div className="pocket-top">
      <button type="button" className="pocket-icon-btn pocket-back" onClick={onBack} aria-label={t(c.back)}>
        ←
      </button>
      <h2>{title}</h2>
    </div>
  );
}

type FormProps = { balance: number; blocked: L | null; onReady: (d: Draft) => void };

/** Amount field with quick picks. Returns the parsed amount and any error. */
function useAmount(balance: number) {
  const [raw, setRaw] = useState("");
  const value = Number(raw) || 0;
  const over = value > balance;
  return { raw, setRaw, value, over, ok: value > 0 && !over };
}

function AmountField({ a, balance, picks }: { a: ReturnType<typeof useAmount>; balance: number; picks: number[] }) {
  const { t } = useLocale();
  return (
    <div className="field">
      <label htmlFor="pocket-amount">{t(c.amount)}</label>
      <span className="pocket-money" dir="ltr">
        <span aria-hidden>$</span>
        <input
          id="pocket-amount"
          type="number"
          inputMode="decimal"
          min={0}
          step="0.01"
          placeholder="0.00"
          value={a.raw}
          onChange={(e) => a.setRaw(e.target.value)}
          aria-invalid={a.over}
          aria-describedby={a.over ? "pocket-amount-err" : undefined}
        />
      </span>
      <div className="chips">
        {picks.map((v) => (
          <button key={v} type="button" className="chip" aria-pressed={a.value === v} onClick={() => a.setRaw(String(v))}>
            <span dir="ltr">${v}</span>
          </button>
        ))}
      </div>
      {a.over && (
        <p className="pocket-err" id="pocket-amount-err">
          {t(c.tooMuch)} <span dir="ltr">{money(balance)}</span>.
        </p>
      )}
    </div>
  );
}

function Submit({ ok, blocked }: { ok: boolean; blocked: L | null }) {
  const { t } = useLocale();
  return (
    <div className="pocket-submit">
      {blocked && <p className="pocket-note">{t(blocked)}</p>}
      <button type="submit" className="pocket-primary" disabled={!ok || !!blocked}>
        {t(c.review)}
      </button>
    </div>
  );
}

function PhoneField({ value, onChange, error }: { value: string; onChange: (v: string) => void; error?: string }) {
  const { t } = useLocale();
  const pretty = value.length > 5 ? `${value.slice(0, 2)} ${value.slice(2, 5)} ${value.slice(5)}` : value.length > 2 ? `${value.slice(0, 2)} ${value.slice(2)}` : value;
  return (
    <div className="field">
      <label htmlFor="pocket-phone">{t(c.phone)}</label>
      <span className="pocket-money" dir="ltr">
        <span aria-hidden>+252</span>
        <input
          id="pocket-phone"
          type="tel"
          inputMode="tel"
          autoComplete="tel-national"
          placeholder="61 234 5678"
          value={pretty}
          onChange={(e) => onChange(digits(e.target.value))}
          aria-invalid={!!error}
          aria-describedby={error ? "pocket-phone-err" : undefined}
        />
      </span>
      {error && (
        <p className="pocket-err" id="pocket-phone-err">
          {error}
        </p>
      )}
    </div>
  );
}

function SendForm({ balance, blocked, onReady }: FormProps) {
  const { t } = useLocale();
  const [phone, setPhone] = useState("");
  const a = useAmount(balance);
  const complete = phone.length === 9;
  const person = directory.find((p) => p.phone === phone);
  const error = !complete
    ? undefined
    : !validPhone(phone)
      ? t(c.badPhone)
      : phone === myPhone
        ? t(c.ownNumber)
        : !person
          ? t(c.noWallet)
          : undefined;

  return (
    <form
      className="pocket-form"
      onSubmit={(e) => {
        e.preventDefault();
        if (person && a.ok) onReady({ kind: "send", who: person.name, detail: fmtPhone(phone), amount: a.value });
      }}
    >
      <PhoneField value={phone} onChange={setPhone} error={error} />
      {person && !error && (
        <p className="pocket-found" aria-live="polite">
          <span aria-hidden>✓</span> <span dir="auto">{person.name}</span>
        </p>
      )}
      {!complete && (
        <div className="field">
          <span>{t(c.people)}</span>
          <div className="chips">
            {directory.slice(0, 4).map((p) => (
              <button key={p.phone} type="button" className="chip" onClick={() => setPhone(p.phone)}>
                {p.name.split(" ")[0]}
              </button>
            ))}
          </div>
        </div>
      )}
      <AmountField a={a} balance={balance} picks={[5, 10, 20, 50]} />
      <Submit ok={!!person && !error && a.ok} blocked={blocked} />
    </form>
  );
}

function PayForm({ balance, blocked, onReady }: FormProps) {
  const { t } = useLocale();
  const [code, setCode] = useState("");
  const a = useAmount(balance);
  const shop = merchants.find((m) => m.code === code);
  const error = code.length === 6 && !shop ? t(c.noShop) : undefined;

  return (
    <form
      className="pocket-form"
      onSubmit={(e) => {
        e.preventDefault();
        if (shop && a.ok) onReady({ kind: "pay", who: shop.name, detail: shop.code, amount: a.value });
      }}
    >
      <div className="field">
        <label htmlFor="pocket-code">{t(c.shopCode)}</label>
        <input
          id="pocket-code"
          className="tabular"
          dir="ltr"
          inputMode="numeric"
          autoComplete="off"
          placeholder="401122"
          value={code}
          onChange={(e) => setCode(e.target.value.replace(/\D/g, "").slice(0, 6))}
          aria-invalid={!!error}
          aria-describedby="pocket-code-help"
        />
        <p className={error ? "pocket-err" : "pocket-help"} id="pocket-code-help">
          {error ?? t(c.shopCodeHelp)}
        </p>
      </div>
      {shop && (
        <p className="pocket-found" aria-live="polite">
          <span aria-hidden>✓</span> {shop.name}
        </p>
      )}
      <AmountField a={a} balance={balance} picks={[2, 5, 10, 20]} />
      <Submit ok={!!shop && a.ok} blocked={blocked} />
    </form>
  );
}

function AirtimeForm({ balance, blocked, onReady }: FormProps) {
  const { t } = useLocale();
  const [tab, setTab] = useState<"airtime" | "data">("airtime");
  const [forMe, setForMe] = useState(true);
  const [phone, setPhone] = useState("");
  const [bundle, setBundle] = useState("w3");
  const a = useAmount(balance);
  const target = forMe ? myPhone : phone;
  const phoneError = !forMe && phone.length === 9 && !validPhone(phone) ? t(c.badPhone) : undefined;
  const b = bundles.find((x) => x.id === bundle)!;
  const amount = tab === "data" ? b.price : a.value;
  const over = amount > balance;
  const ok = validPhone(target) && amount > 0 && !over;

  return (
    <form
      className="pocket-form"
      onSubmit={(e) => {
        e.preventDefault();
        if (!ok) return;
        const who = tab === "data" ? `${b.data} · ${fmtPhone(target)}` : fmtPhone(target);
        onReady({ kind: "airtime", who, detail: fmtPhone(target), amount });
      }}
    >
      <div className="seg" role="tablist">
        <button type="button" role="tab" aria-selected={tab === "airtime"} onClick={() => setTab("airtime")}>
          {t(c.airtimeTab)}
        </button>
        <button type="button" role="tab" aria-selected={tab === "data"} onClick={() => setTab("data")}>
          {t(c.dataTab)}
        </button>
      </div>

      <div className="field">
        <span>{t(c.forWhom)}</span>
        <div className="chips">
          <button type="button" className="chip" aria-pressed={forMe} onClick={() => setForMe(true)}>
            {t(c.mine)}
          </button>
          <button type="button" className="chip" aria-pressed={!forMe} onClick={() => setForMe(false)}>
            {t(c.other)}
          </button>
        </div>
      </div>
      {!forMe && <PhoneField value={phone} onChange={setPhone} error={phoneError} />}

      {tab === "airtime" ? (
        <AmountField a={a} balance={balance} picks={[0.5, 1, 2, 5]} />
      ) : (
        <fieldset className="pocket-options">
          <legend className="sr-only">{t(c.dataTab)}</legend>
          {bundles.map((x) => (
            <label key={x.id} className="pocket-option">
              <input type="radio" name="bundle" checked={bundle === x.id} onChange={() => setBundle(x.id)} />
              <span className="pocket-option-main" dir="ltr">
                {x.data}
              </span>
              <span className="pocket-option-sub">
                <span className="tabular">{x.days}</span> {t(x.days === 1 ? c.day : c.days)}
              </span>
              <span className="pocket-option-price tabular" dir="ltr">
                {money(x.price)}
              </span>
            </label>
          ))}
          {over && (
            <p className="pocket-err">
              {t(c.tooMuch)} <span dir="ltr">{money(balance)}</span>.
            </p>
          )}
        </fieldset>
      )}
      <Submit ok={ok} blocked={blocked} />
    </form>
  );
}

function BillForm({ balance, blocked, onReady }: FormProps) {
  const { t } = useLocale();
  const [id, setId] = useState("power");
  const [account, setAccount] = useState("");
  const a = useAmount(balance);
  const biller = billers.find((b) => b.id === id)!;
  const ok = account.trim().length >= 4 && a.ok;

  return (
    <form
      className="pocket-form"
      onSubmit={(e) => {
        e.preventDefault();
        if (ok) onReady({ kind: "bill", who: biller.name, detail: account.trim(), amount: a.value });
      }}
    >
      <fieldset className="field">
        <legend className="field-legend">{t(c.biller)}</legend>
        <div className="chips">
          {billers.map((b) => (
            <button key={b.id} type="button" className="chip" aria-pressed={id === b.id} onClick={() => setId(b.id)}>
              {t(b.name)}
            </button>
          ))}
        </div>
      </fieldset>
      <div className="field">
        <label htmlFor="pocket-account">{t(biller.account)}</label>
        <input
          id="pocket-account"
          className="tabular"
          dir="ltr"
          inputMode="numeric"
          autoComplete="off"
          value={account}
          onChange={(e) => setAccount(e.target.value.replace(/[^\dA-Za-z-]/g, "").slice(0, 16))}
        />
      </div>
      <AmountField a={a} balance={balance} picks={[10, 20, 50, 100]} />
      <Submit ok={ok} blocked={blocked} />
    </form>
  );
}

const PIN = "1234";

function Review({ draft, balance, onConfirmed }: { draft: Draft; balance: number; onConfirmed: () => void }) {
  const { t } = useLocale();
  const [pin, setPin] = useState("");
  const [state, setState] = useState<"idle" | "wrong" | "working">("idle");

  useEffect(() => {
    if (pin.length !== 4) return;
    if (pin === PIN) {
      setState("working");
      const id = window.setTimeout(onConfirmed, 900);
      return () => window.clearTimeout(id);
    }
    setState("wrong");
    const id = window.setTimeout(() => setPin(""), 420);
    return () => window.clearTimeout(id);
  }, [pin, onConfirmed]);

  const press = (k: string) => {
    if (state === "working") return;
    if (state === "wrong") setState("idle");
    setPin((p) => (k === "del" ? p.slice(0, -1) : p.length < 4 ? p + k : p));
  };

  const whoLabel = draft.kind === "pay" ? c.shop : draft.kind === "bill" ? c.kBill : c.to;

  return (
    <div className="pocket-review">
      <dl className="pocket-rows">
        <div>
          <dt>{t(whoLabel)}</dt>
          <dd>
            <span dir="auto">{t(draft.who)}</span>
            {draft.kind !== "airtime" && (
              <span className="pocket-rows-sub tabular" dir="ltr">
                {draft.detail}
              </span>
            )}
          </dd>
        </div>
        <div>
          <dt>{t(c.amount)}</dt>
          <dd className="tabular" dir="ltr">
            {money(draft.amount)}
          </dd>
        </div>
        <div>
          <dt>{t(c.fee)}</dt>
          <dd>{t(c.free)}</dd>
        </div>
        <div>
          <dt>{t(c.after)}</dt>
          <dd className="tabular" dir="ltr">
            {money(balance - draft.amount)}
          </dd>
        </div>
      </dl>

      <div className="pocket-pin" data-state={state}>
        <p className="pocket-pin-label" aria-live="polite">
          {state === "working" ? (
            t(c.working)
          ) : state === "wrong" ? (
            <span className="pocket-err">{t(c.wrongPin)}</span>
          ) : (
            <>
              {t(c.pinTo)} <span dir="ltr">{money(draft.amount)}</span>
            </>
          )}
        </p>
        <div className="pocket-dots" aria-hidden>
          {[0, 1, 2, 3].map((i) => (
            <span key={i} data-on={i < pin.length} />
          ))}
        </div>
        <div className="pocket-keys" dir="ltr">
          {["1", "2", "3", "4", "5", "6", "7", "8", "9", "", "0", "del"].map((k) =>
            k === "" ? (
              <span key="blank" />
            ) : (
              <button
                key={k}
                type="button"
                onClick={() => press(k)}
                disabled={state === "working"}
                aria-label={k === "del" ? t(c.del) : k}
              >
                {k === "del" ? "⌫" : k}
              </button>
            ),
          )}
        </div>
      </div>
    </div>
  );
}

function Done({ draft, tx, onDone }: { draft: Draft; tx: Tx; onDone: () => void }) {
  const { t } = useLocale();
  const [copied, setCopied] = useState(false);
  const time = new Date(tx.at).toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit" });
  const receipt = `${t(doneTitle[draft.kind])} ${money(draft.amount)} · ${t(draft.who)} · ${t(c.ref)} ${tx.ref} · ${time}`;

  return (
    <div className="pocket-done">
      <span className="pocket-check" aria-hidden>
        ✓
      </span>
      <h2>{t(doneTitle[draft.kind])}</h2>
      <p className="pocket-done-amount tabular" dir="ltr">
        {money(draft.amount)}
      </p>
      <p className="pocket-done-who" dir="auto">
        {t(draft.who)}
      </p>
      <p className="pocket-done-meta tabular">
        {t(c.ref)} <bdi>{tx.ref}</bdi> · <bdi>{time}</bdi>
      </p>
      <div className="pocket-done-actions">
        <button type="button" className="pocket-primary" onClick={onDone} autoFocus>
          {t(c.done)}
        </button>
        <button
          type="button"
          className="pocket-secondary"
          onClick={() => {
            navigator.clipboard?.writeText(receipt).then(() => setCopied(true), () => {});
          }}
        >
          {t(copied ? c.copied : c.copy)}
        </button>
      </div>
    </div>
  );
}

/* ——— card ——— */

function CardScreen({
  frozen,
  onFreeze,
  activity,
  now,
  onBack,
}: {
  frozen: boolean;
  onFreeze: (v: boolean) => void;
  activity: Tx[];
  now: number;
  onBack: () => void;
}) {
  const { t } = useLocale();
  const week = activity
    .filter((x) => x.kind === "pay" && x.at > now - 7 * 86_400_000)
    .reduce((s, x) => s - x.amount, 0);

  return (
    <div className="pocket-flow">
      <TopBar title={t(c.cardTitle)} onBack={onBack} />
      <div className="pocket-card" data-frozen={frozen}>
        <span className="pocket-card-kind">{t(c.virtual)}</span>
        <span className="pocket-card-num tabular" dir="ltr">
          •••• •••• •••• 4821
        </span>
        <span className="pocket-card-exp tabular" dir="ltr">
          09/29
        </span>
        {frozen && <span className="pocket-card-badge">{t(c.frozen)}</span>}
      </div>
      <label className="toggle pocket-freeze">
        <input type="checkbox" checked={frozen} onChange={(e) => onFreeze(e.target.checked)} />
        <span className="toggle-ui" aria-hidden />
        <span>
          {t(c.freeze)}
          <span className="pocket-help">{t(c.freezeHelp)}</span>
        </span>
      </label>
      <dl className="pocket-rows">
        <div>
          <dt>{t(c.spent)}</dt>
          <dd className="tabular" dir="ltr">
            {money(week)}
          </dd>
        </div>
        <div>
          <dt>{t(c.limit)}</dt>
          <dd className="tabular" dir="ltr">
            {money(500)}
          </dd>
        </div>
      </dl>
    </div>
  );
}

/* ——— icons ——— */

const Svg = ({ children }: { children: React.ReactNode }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
    {children}
  </svg>
);
const IconSend = () => (
  <Svg>
    <path d="M7 17 17 7M9 7h8v8" />
  </Svg>
);
const IconShop = () => (
  <Svg>
    <path d="M4 9h16l-1 11H5L4 9Z" />
    <path d="M9 9V7a3 3 0 0 1 6 0v2" />
  </Svg>
);
const IconSignal = () => (
  <Svg>
    <path d="M5 19v-3M10 19v-7M15 19V8M20 19V4" />
  </Svg>
);
const IconBill = () => (
  <Svg>
    <path d="M6 3h12v18l-3-2-3 2-3-2-3 2V3Z" />
    <path d="M9 8h6M9 12h6" />
  </Svg>
);
const IconEye = () => (
  <Svg>
    <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12Z" />
    <circle cx="12" cy="12" r="3" />
  </Svg>
);
const IconEyeOff = () => (
  <Svg>
    <path d="M3 3l18 18M10.6 5.1A10 10 0 0 1 12 5c6.5 0 10 7 10 7a17 17 0 0 1-3.2 4.2M6.6 6.6A17 17 0 0 0 2 12s3.5 7 10 7a9.6 9.6 0 0 0 5.4-1.6" />
    <path d="M9.9 9.9a3 3 0 0 0 4.2 4.2" />
  </Svg>
);
