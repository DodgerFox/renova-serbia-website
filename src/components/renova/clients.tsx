import { useState } from "react";
import { ArrowUpRight, Phone } from "lucide-react";
import {
  bill,
  clientsCopy,
  clientsPath,
  estimateCopy,
  estimatePath,
  lightCopy,
  lightPath,
} from "@/data/clients";
import { sendLead } from "@/lib/lead";
import { PHONE_DISPLAY, PHONE_E164, type Lang } from "@/data/site";

const homeOf = { ru: "/", en: "/en", sr: "/sr" } as const;

function Shell({ lang, children }: { lang: Lang; children: React.ReactNode }) {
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
      <main className="mx-auto max-w-3xl px-5 py-12">{children}</main>
    </div>
  );
}

function LeadForm({ lang, source }: { lang: Lang; source: string }) {
  const copy = lightCopy[lang];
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
      const result = await sendLead({ data: { channel, contact: normalized, comment: note, quote: source } });
      setState(result.ok ? "sent" : "error");
    } catch {
      setState("error");
    }
  }

  return (
    <form onSubmit={submit} className="mt-8 grid gap-3 rounded-card border border-line bg-cream p-5">
      <p className="text-sm text-muted">{copy.formLead}</p>
      <input
        required
        value={contact}
        onChange={(event) => setContact(event.target.value)}
        placeholder="+381 … или @telegram"
        className="h-12 rounded-2xl border border-line bg-paper px-4"
        autoComplete="tel"
      />
      <textarea
        value={note}
        onChange={(event) => setNote(event.target.value)}
        rows={3}
        placeholder={lang === "sr" ? "Grad, šta treba" : lang === "en" ? "City, what you need" : "Город, что нужно"}
        className="rounded-2xl border border-line bg-paper px-4 py-3"
      />
      <button type="submit" disabled={state === "sending"} className="h-12 rounded-full bg-copper font-semibold text-cream">
        {state === "sending" ? "…" : copy.cta}
      </button>
      {state === "sent" ? <p className="text-sm font-semibold">{lang === "en" ? "Sent." : lang === "sr" ? "Poslato." : "Заявка ушла."}</p> : null}
      {state === "error" ? <p className="text-sm text-copper">@alekseichernovv</p> : null}
    </form>
  );
}

export function ClientsIndex({ lang }: { lang: Lang }) {
  const copy = clientsCopy[lang];
  const cards = [
    { href: lightPath(lang), title: lightCopy[lang].h1, text: lightCopy[lang].lead },
    { href: estimatePath(lang), title: estimateCopy[lang].h1, text: estimateCopy[lang].lead },
  ];
  return (
    <Shell lang={lang}>
      <p className="text-sm font-semibold uppercase tracking-widest text-copper">{copy.nav}</p>
      <h1 className="mt-3 font-display text-4xl font-bold">{copy.title}</h1>
      <p className="mt-4 max-w-xl text-lg text-muted">{copy.lead}</p>
      <ul className="mt-10 grid gap-4">
        {cards.map((card) => (
          <li key={card.href}>
            <a href={card.href} className="block rounded-card border border-line bg-cream p-6">
              <h2 className="font-display text-2xl font-bold">{card.title}</h2>
              <p className="mt-2 text-muted">{card.text}</p>
              <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-copper">
                {lang === "en" ? "Open" : lang === "sr" ? "Otvori" : "Открыть"}
                <ArrowUpRight className="size-4" />
              </span>
            </a>
          </li>
        ))}
      </ul>
    </Shell>
  );
}

export function LightLanding({ lang }: { lang: Lang }) {
  const copy = lightCopy[lang];
  const [kwh, setKwh] = useState(900);
  const result = bill(kwh);
  const zone = result.zone === "red" ? copy.red : result.zone === "blue" ? copy.blue : copy.green;
  return (
    <Shell lang={lang}>
      <a href={clientsPath(lang)} className="text-sm font-semibold text-copper">
        {clientsCopy[lang].nav}
      </a>
      <p className="mt-4 text-sm font-semibold uppercase tracking-widest text-copper">{copy.kicker}</p>
      <h1 className="mt-3 font-display text-4xl font-bold">{copy.h1}</h1>
      <p className="mt-4 text-lg text-muted">{copy.lead}</p>

      <section className="mt-10 rounded-card border border-line bg-cream p-6">
        <label className="text-sm font-semibold" htmlFor="kwh">
          {copy.kwh}
        </label>
        <input
          id="kwh"
          type="number"
          min={0}
          max={5000}
          value={kwh}
          onChange={(event) => setKwh(Number(event.target.value) || 0)}
          className="mt-2 h-12 w-full rounded-2xl border border-line bg-paper px-4 text-lg"
        />
        <dl className="mt-6 grid grid-cols-2 gap-4">
          <div>
            <dt className="text-sm text-muted">{copy.now}</dt>
            <dd className="font-display text-3xl font-bold">{result.now.toLocaleString("sr-RS")} RSD</dd>
          </div>
          <div>
            <dt className="text-sm text-muted">{copy.after}</dt>
            <dd className="font-display text-3xl font-bold text-copper">{result.after.toLocaleString("sr-RS")} RSD</dd>
          </div>
        </dl>
        <p className="mt-4 text-sm">
          {copy.zone}: <strong>{zone}</strong>
          {result.zone === "red" ? " · +21,8%" : ""}
          {" · "}
          {Math.round((result.after - result.now) * 12).toLocaleString("sr-RS")} RSD {copy.year}
        </p>
        <p className="mt-3 text-xs text-muted">{copy.note}</p>
      </section>

      <h2 className="mt-12 font-display text-3xl font-bold">{copy.works}</h2>
      <ul className="mt-4 divide-y divide-line border-y border-line">
        {copy.items.map(([name, text, price]) => (
          <li key={name} className="grid gap-1 py-4 sm:grid-cols-[8rem_1fr_auto] sm:items-baseline">
            <span className="font-display font-bold">{name}</span>
            <span className="text-muted">{text}</span>
            <span className="font-semibold">{price}</span>
          </li>
        ))}
      </ul>
      <LeadForm lang={lang} source="лендинг: счёт за свет" />
    </Shell>
  );
}

export function EstimateLanding({ lang }: { lang: Lang }) {
  const copy = estimateCopy[lang];
  return (
    <Shell lang={lang}>
      <a href={clientsPath(lang)} className="text-sm font-semibold text-copper">
        {clientsCopy[lang].nav}
      </a>
      <p className="mt-4 text-sm font-semibold uppercase tracking-widest text-copper">{copy.kicker}</p>
      <h1 className="mt-3 font-display text-4xl font-bold">{copy.h1}</h1>
      <p className="mt-4 text-lg text-muted">{copy.lead}</p>

      <h2 className="mt-10 font-display text-2xl font-bold">{copy.why}</h2>
      <ul className="mt-4 grid gap-3">
        {copy.points.map((point) => (
          <li key={point} className="rounded-2xl border border-line bg-cream px-4 py-3">
            {point}
          </li>
        ))}
      </ul>

      <h2 className="mt-10 font-display text-2xl font-bold">{copy.levels}</h2>
      <ul className="mt-4 divide-y divide-line border-y border-line">
        {copy.rows.map(([name, text, price]) => (
          <li key={name} className="grid gap-1 py-4 sm:grid-cols-[8rem_1fr_auto] sm:items-baseline">
            <span className="font-display font-bold">{name}</span>
            <span className="text-muted">{text}</span>
            <span className="font-semibold">{price}</span>
          </li>
        ))}
      </ul>
      <p className="mt-3 text-sm text-muted">{copy.foot}</p>
      <LeadForm lang={lang} source="лендинг: смета для агентства" />
    </Shell>
  );
}
