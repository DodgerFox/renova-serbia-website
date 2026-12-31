import { useState } from "react";
import { Check, Gift, Phone, Users } from "lucide-react";
import type { Lang } from "@/data/site";
import { PHONE_DISPLAY, PHONE_E164 } from "@/data/site-shared";

const homeOf = { ru: "/", en: "/en", sr: "/sr" } as const;

const copy = {
  ru: {
    kicker: "Реферальная программа",
    h1: "Приведи клиента — получи 5%",
    lead: "Приведи человека на ремонт. Когда он оплатит работу, ты получишь 5% от стоимости ремонта. Белград и Нови-Сад.",
    how: "Как это работает",
    steps: [
      { title: "Расскажи о нас", text: "Другу, соседу, знакомому, которому нужен ремонт." },
      { title: "Он оставляет заявку", text: "Указывает, что пришёл от тебя. Или пишешь нам сам." },
      { title: "Мы делаем ремонт", text: "Смета, работы, приёмка. Как обычно." },
      { title: "Ты получаешь 5%", text: "После оплаты клиентом. На карту или наличными." },
    ],
    example: "Пример",
    exampleText: "Ремонт на 4 000 €. Ты получаешь 200 €. На 8 000 € — 400 €.",
    cta: "Привести клиента",
    formLead: "Телефон или Telegram — напишем и объясним детали.",
    sent: "Заявка отправлена. Свяжемся.",
  },
  en: {
    kicker: "Referral program",
    h1: "Bring a client — get 5%",
    lead: "Bring someone who needs renovation. When they pay, you get 5% of the job cost. Belgrade and Novi Sad.",
    how: "How it works",
    steps: [
      { title: "Tell someone", text: "A friend, neighbour, or contact who needs work done." },
      { title: "They request", text: "They say you sent them. Or you message us." },
      { title: "We do the job", text: "Quote, work, acceptance. As usual." },
      { title: "You get 5%", text: "After the client pays. Card or cash." },
    ],
    example: "Example",
    exampleText: "A €4,000 job. You get €200. On €8,000 — €400.",
    cta: "Refer a client",
    formLead: "Phone or Telegram — we'll explain the details.",
    sent: "Request sent. We'll be in touch.",
  },
  sr: {
    kicker: "Referalni program",
    h1: "Dovedi klijenta — dobij 5%",
    lead: "Dovedi osobu kojoj treba renoviranje. Kada plati, dobijaš 5% od cene radova. Beograd i Novi Sad.",
    how: "Kako radi",
    steps: [
      { title: "Reci nekome", text: "Prijatelju, komšiji, poznaniku kome treba rad." },
      { title: "Ostavi zahtev", text: "Kaže da ste vi poslali. Ili nam pišete sami." },
      { title: "Radimo renoviranje", text: "Predračun, radovi, primopredaja. Kao obično." },
      { title: "Dobijate 5%", text: "Nakon što klijent plati. Na račun ili keš." },
    ],
    example: "Primer",
    exampleText: "Renoviranje od 4.000 €. Vi dobijate 200 €. Na 8.000 € — 400 €.",
    cta: "Dovedi klijenta",
    formLead: "Telefon ili Telegram — javićemo se i objasniti.",
    sent: "Zahtev je poslat. Javićemo se.",
  },
};

function Form({ lang }: { lang: Lang }) {
  const c = copy[lang];
  const [contact, setContact] = useState("");
  const [note, setNote] = useState("");
  const [state, setState] = useState<"idle" | "sending" | "sent" | "error">("idle");

  async function submit(event: React.FormEvent) {
    event.preventDefault();
    const value = contact.trim();
    const channel = value.startsWith("@") ? "telegram" : "phone";
    const normalized = channel === "phone" && !value.startsWith("+") ? `+${value.replace(/\D/g, "")}` : value;
    setState("sending");
    try {
      const { sendLead } = await import("@/lib/lead");
      const result = await sendLead({ data: { channel, contact: normalized, comment: `Реферал: ${note.trim()}`, quote: "referral" } });
      setState(result.ok ? "sent" : "error");
    } catch {
      setState("error");
    }
  }

  return (
    <form id="request" onSubmit={submit} className="mt-10 grid gap-3 rounded-card border border-line bg-cream p-5">
      <p className="text-sm text-muted">{c.formLead}</p>
      <input required value={contact} onChange={(e) => setContact(e.target.value)} placeholder="+381 … или @telegram" className="h-12 rounded-2xl border border-line bg-paper px-4" autoComplete="tel" />
      <textarea value={note} onChange={(e) => setNote(e.target.value)} rows={3} placeholder={lang === "ru" ? "Кого приведёте" : lang === "sr" ? "Koga dovodite" : "Who you're referring"} className="rounded-2xl border border-line bg-paper px-4 py-3" />
      <button type="submit" disabled={state === "sending"} className="h-12 rounded-full bg-copper font-semibold text-cream">{state === "sending" ? "…" : c.cta}</button>
      {state === "sent" ? <p className="text-sm font-semibold">{c.sent}</p> : null}
      {state === "error" ? <p className="text-sm text-copper">@alekseichernovv</p> : null}
    </form>
  );
}

export function ReferralLanding({ lang }: { lang: Lang }) {
  const c = copy[lang];
  return (
    <div className="min-h-screen bg-paper text-ink">
      <header className="sticky top-0 z-40 border-b border-line/80 bg-paper/90 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-3xl items-center justify-between px-5">
          <a href={homeOf[lang]} className="flex items-center gap-2">
            <span className="grid size-8 place-items-center rounded-full bg-ink font-display text-sm font-bold text-cream">N</span>
            <span className="font-display text-lg font-bold">NOVA</span>
          </a>
          <a href={`tel:+${PHONE_E164}`} className="inline-flex h-11 items-center gap-2 rounded-full bg-ink px-4 text-sm font-semibold text-cream">
            <Phone className="size-4" />
            {PHONE_DISPLAY}
          </a>
        </div>
      </header>
      <main className="mx-auto max-w-3xl px-5 py-10 pb-24">
        <p className="text-sm font-semibold uppercase tracking-widest text-copper">{c.kicker}</p>
        <h1 className="mt-3 font-display text-4xl font-bold leading-tight sm:text-5xl">{c.h1}</h1>
        <p className="mt-4 max-w-xl text-lg leading-relaxed text-muted">{c.lead}</p>

        <div className="mt-6 flex items-center gap-3 rounded-card bg-ink p-5 text-cream">
          <Gift className="size-10 shrink-0 text-copper" />
          <div>
            <p className="font-display text-2xl font-bold">5%</p>
            <p className="text-sm text-sand">{lang === "ru" ? "от стоимости ремонта" : lang === "sr" ? "od cene renoviranja" : "of the job cost"}</p>
          </div>
        </div>

        <h2 className="mt-12 font-display text-2xl font-bold">{c.how}</h2>
        <ol className="mt-5 grid gap-3">
          {c.steps.map((step, i) => (
            <li key={step.title} className="flex gap-4 rounded-card border border-line bg-cream p-4">
              <span className="grid size-9 shrink-0 place-items-center rounded-full bg-ink font-display text-sm font-bold text-cream">{i + 1}</span>
              <div>
                <h3 className="font-display text-lg font-bold">{step.title}</h3>
                <p className="mt-1 text-sm text-muted">{step.text}</p>
              </div>
            </li>
          ))}
        </ol>

        <section className="mt-10 rounded-card border border-copper/30 bg-copper/5 p-6">
          <Users className="size-8 text-copper" />
          <h2 className="mt-3 font-display text-2xl font-bold">{c.example}</h2>
          <p className="mt-3 text-muted">{c.exampleText}</p>
        </section>

        <ul className="mt-6 flex flex-wrap gap-2">
          {(lang === "ru" ? ["Без ограничений", "Платим после оплаты клиентом", "Белград и Нови-Сад"] : lang === "sr" ? ["Bez ograničenja", "Plaćamo nakon uplate", "Beograd i Novi Sad"] : ["No limits", "Paid after client pays", "Belgrade and Novi Sad"]).map((item) => (
            <li key={item} className="inline-flex items-center gap-1.5 rounded-full border border-line bg-cream px-3 py-1.5 text-sm">
              <Check className="size-3.5 text-copper" />
              {item}
            </li>
          ))}
        </ul>

        <Form lang={lang} />
      </main>

      <div className="fixed inset-x-0 bottom-0 z-30 border-t border-line bg-paper/95 p-3 backdrop-blur sm:hidden">
        <a href="#request" className="flex h-12 items-center justify-center rounded-full bg-copper font-semibold text-cream">{c.cta}</a>
      </div>

      <footer className="border-t border-line">
        <div className="mx-auto flex max-w-3xl flex-col gap-2 px-5 py-8 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="font-display font-bold">NOVA</p>
            <p className="text-sm text-muted">{lang === "ru" ? "Ремонт квартир в Белграде и Нови-Саде" : lang === "sr" ? "Renoviranje stanova u Beogradu i Novom Sadu" : "Apartment renovation in Belgrade and Novi Sad"}</p>
          </div>
          <a href={`tel:+${PHONE_E164}`} className="text-sm font-semibold text-copper-text">{PHONE_DISPLAY}</a>
        </div>
        <p className="mx-auto max-w-3xl border-t border-line px-5 py-4 text-xs text-muted">© {new Date().getFullYear()} NOVA.</p>
      </footer>
    </div>
  );
}
