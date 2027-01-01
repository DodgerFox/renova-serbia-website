import { useEffect, useState, type FormEvent } from "react";
import { sendLead } from "@/lib/lead";
import { Contacts } from "@/components/renova/contacts";
import { requestCopy } from "@/data/request-copy";
import type { Lang } from "@/data/site";

/** Optional "type of premises" chips; the picked label is prepended to the comment sent with the lead. */
export type RequestKinds = { label: string; options: { id: string; label: string }[]; initial: string };

export function Request({
  lang,
  quote,
  title,
  lead,
  notePh,
  kinds,
}: {
  lang: Lang;
  quote: string | null;
  title?: string;
  lead?: string;
  notePh?: string;
  kinds?: RequestKinds;
}) {
  const copy = requestCopy[lang];
  const [kind, setKind] = useState(kinds?.initial ?? "");
  const [channel, setChannel] = useState<Channel>("phone");
  const [dial, setDial] = useState("381");
  const [national, setNational] = useState("");
  const [contact, setContact] = useState("");
  const [comment, setComment] = useState("");
  const [state, setState] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [toast, setToast] = useState<"sent" | "error" | null>(null);
  const [invalid, setInvalid] = useState(false);
  const phone = channel !== "telegram";

  useEffect(() => {
    if (!toast) return;
    const id = window.setTimeout(() => setToast(null), 7000);
    return () => window.clearTimeout(id);
  }, [toast]);

  function pick(next: Channel) {
    setChannel(next);
    setContact("");
    setNational("");
    setInvalid(false);
    setState("idle");
  }

  async function submit(e: FormEvent) {
    e.preventDefault();
    const value = channel === "telegram" ? contact : fullPhone(dial, national);
    if (!validContact(channel, value, dial, national)) {
      setInvalid(true);
      return;
    }
    setInvalid(false);
    setState("sending");
    try {
      const kindLabel = kinds?.options.find((item) => item.id === kind)?.label;
      const fullComment = kinds && kindLabel ? `${kinds.label}: ${kindLabel}. ${comment}`.trim() : comment;
      const result = await sendLead({ data: { channel, contact: value, comment: fullComment, quote: quote ?? "" } });
      setState(result.ok ? "sent" : "error");
      setToast(result.ok ? "sent" : "error");
    } catch {
      setState("error");
      setToast("error");
    }
  }

  const channels: { id: Channel; label: string }[] = [
    { id: "phone", label: copy.chPhone },
    { id: "telegram", label: copy.chTelegram },
    { id: "viber", label: copy.chViber },
    { id: "whatsapp", label: copy.chWhatsapp },
  ];

  return (
    <>
    <section id="request" className="border-t border-line bg-cream">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-16 lg:grid-cols-2">
        <div>
          <h2 className="font-display text-4xl font-bold break-words">{title ?? copy.requestTitle}</h2>
          <p className="mt-4 text-muted">{lead ?? copy.requestLead}</p>
          <div className="mt-6">
            <Contacts />
          </div>
        </div>
        <form onSubmit={submit} className="grid gap-3">
          <div className="grid gap-2">
            <label htmlFor="lead-contact" className="text-sm font-semibold">{copy.contact}</label>
            <div className="flex flex-wrap gap-2">
              {channels.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  aria-pressed={channel === item.id}
                  onClick={() => pick(item.id)}
                  className={`h-10 rounded-full px-4 text-sm font-semibold ${
                    channel === item.id ? "bg-ink text-cream" : "border border-line bg-paper"
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>
            <div className="flex gap-2">
              {phone ? (
                <select
                  aria-label={lang === "en" ? "Country code" : lang === "sr" ? "Pozivni broj" : "Код страны"}
                  value={dial}
                  onChange={(e) => {
                    setDial(e.target.value);
                    setNational("");
                    setInvalid(false);
                    setState("idle");
                  }}
                  className="h-12 w-[9.25rem] shrink-0 rounded-2xl border border-line bg-paper px-2 font-medium"
                >
                  {DIALS.map((item) => (
                    <option key={item.iso} value={item.dial}>
                      {item.name[lang]} +{item.dial}
                    </option>
                  ))}
                </select>
              ) : null}
              <input
                id="lead-contact"
                required
                aria-invalid={invalid || undefined}
                aria-describedby={invalid ? "lead-contact-error" : undefined}
                inputMode={phone ? "tel" : "text"}
                autoComplete={phone ? "tel" : "off"}
                autoCapitalize="off"
                spellCheck={false}
                value={phone ? groupDigits(national, dialMeta(dial).groups) : contact}
                placeholder={phone ? dialMeta(dial).groups.map((n) => "0".repeat(n)).join(" ") : copy.phTelegram}
                onChange={(e) => {
                  if (phone) {
                    const parsed = parsePhone(e.target.value, dial);
                    setDial(parsed.dial);
                    setNational(parsed.national);
                  } else {
                    setContact(formatTelegram(e.target.value));
                  }
                  setInvalid(false);
                  setState("idle");
                }}
                className="h-12 w-0 min-w-0 flex-1 rounded-2xl border border-line bg-paper px-4 font-medium"
              />
            </div>
            {invalid ? <p id="lead-contact-error" role="alert" className="text-sm text-copper-text">{copy.badContact}</p> : null}
          </div>
          {kinds ? (
            <fieldset className="grid gap-2">
              <legend className="text-sm font-semibold">{kinds.label}</legend>
              <div className="flex flex-wrap gap-2">
                {kinds.options.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    aria-pressed={kind === item.id}
                    onClick={() => setKind(item.id)}
                    className={`h-10 rounded-full px-4 text-sm font-semibold ${
                      kind === item.id ? "bg-ink text-cream" : "border border-line bg-paper"
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            </fieldset>
          ) : null}
          <label className="grid gap-1 text-sm font-semibold">
            {copy.note}
            <textarea
              value={comment}
              onChange={(e) => setComment(e.target.value)}
              rows={3}
              maxLength={1000}
              className="rounded-2xl border border-line bg-paper px-4 py-3 font-medium"
              placeholder={notePh ?? copy.notePh}
            />
          </label>
          {quote ? <p className="text-sm text-muted">{copy.quoteAttached}</p> : null}
          <button
            type="submit"
            disabled={state === "sending"}
            aria-busy={state === "sending"}
            className="h-12 rounded-full bg-ink font-semibold text-cream disabled:opacity-60"
          >
            {state === "sending" ? copy.sending : copy.send}
          </button>
        </form>
      </div>
    </section>
    {toast ? (
      <div
        role="status"
        className="fixed bottom-24 right-4 z-50 w-[min(20rem,calc(100%-2rem))] rounded-2xl bg-ink p-4 text-cream shadow-xl sm:bottom-6"
      >
        <p className="font-display text-lg font-bold leading-tight">{toast === "sent" ? copy.sent : copy.sendError}</p>
      </div>
    ) : null}
    </>
  );
}

type Channel = "phone" | "telegram" | "viber" | "whatsapp";

const DIALS: { iso: string; dial: string; min: number; max: number; groups: number[]; name: Record<Lang, string> }[] = [
  { iso: "RS", dial: "381", min: 8, max: 9, groups: [2, 3, 4], name: { ru: "Сербия", en: "Serbia", sr: "Srbija" } },
  { iso: "ME", dial: "382", min: 8, max: 8, groups: [2, 3, 3], name: { ru: "Черногория", en: "Montenegro", sr: "Crna Gora" } },
  { iso: "BA", dial: "387", min: 8, max: 8, groups: [2, 3, 3], name: { ru: "Босния", en: "Bosnia", sr: "Bosna" } },
  { iso: "HR", dial: "385", min: 8, max: 9, groups: [2, 3, 4], name: { ru: "Хорватия", en: "Croatia", sr: "Hrvatska" } },
  { iso: "SI", dial: "386", min: 8, max: 8, groups: [2, 3, 3], name: { ru: "Словения", en: "Slovenia", sr: "Slovenija" } },
  { iso: "MK", dial: "389", min: 8, max: 8, groups: [2, 3, 3], name: { ru: "Македония", en: "N. Macedonia", sr: "Makedonija" } },
  { iso: "HU", dial: "36", min: 8, max: 9, groups: [2, 3, 4], name: { ru: "Венгрия", en: "Hungary", sr: "Mađarska" } },
  { iso: "RO", dial: "40", min: 9, max: 9, groups: [3, 3, 3], name: { ru: "Румыния", en: "Romania", sr: "Rumunija" } },
  { iso: "BG", dial: "359", min: 8, max: 9, groups: [2, 3, 4], name: { ru: "Болгария", en: "Bulgaria", sr: "Bugarska" } },
  { iso: "UA", dial: "380", min: 9, max: 9, groups: [2, 3, 4], name: { ru: "Украина", en: "Ukraine", sr: "Ukrajina" } },
  { iso: "RU", dial: "7", min: 10, max: 10, groups: [3, 3, 2, 2], name: { ru: "Россия", en: "Russia", sr: "Rusija" } },
  { iso: "GE", dial: "995", min: 9, max: 9, groups: [3, 2, 2, 2], name: { ru: "Грузия", en: "Georgia", sr: "Gruzija" } },
  { iso: "DE", dial: "49", min: 10, max: 11, groups: [3, 3, 4], name: { ru: "Германия", en: "Germany", sr: "Nemačka" } },
  { iso: "AT", dial: "43", min: 9, max: 11, groups: [3, 3, 4], name: { ru: "Австрия", en: "Austria", sr: "Austrija" } },
  { iso: "IT", dial: "39", min: 9, max: 10, groups: [3, 3, 4], name: { ru: "Италия", en: "Italy", sr: "Italija" } },
  { iso: "GR", dial: "30", min: 10, max: 10, groups: [3, 3, 4], name: { ru: "Греция", en: "Greece", sr: "Grčka" } },
  { iso: "TR", dial: "90", min: 10, max: 10, groups: [3, 3, 4], name: { ru: "Турция", en: "Turkey", sr: "Turska" } },
];

function dialMeta(dial: string) {
  return DIALS.find((item) => item.dial === dial) ?? DIALS[0];
}

function groupDigits(digits: string, groups: number[]) {
  const parts: string[] = [];
  let index = 0;
  for (const size of groups) {
    if (index >= digits.length) break;
    parts.push(digits.slice(index, index + size));
    index += size;
  }
  if (index < digits.length) parts.push(digits.slice(index));
  return parts.join(" ");
}

function parsePhone(raw: string, dial: string) {
  const international = raw.trim().startsWith("+") || raw.trim().startsWith("00");
  let digits = raw.replace(/\D/g, "");
  if (digits.startsWith("00")) digits = digits.slice(2);
  if (international) {
    const found = [...DIALS].sort((a, b) => b.dial.length - a.dial.length).find((item) => digits.startsWith(item.dial));
    if (found) {
      return { dial: found.dial, national: digits.slice(found.dial.length).replace(/^0/, "").slice(0, found.max) };
    }
  }
  if (digits.startsWith("0")) digits = digits.slice(1);
  const meta = dialMeta(dial);
  return { dial, national: digits.slice(0, meta.max) };
}

function fullPhone(dial: string, national: string) {
  const spaced = groupDigits(national, dialMeta(dial).groups);
  return spaced ? `+${dial} ${spaced}` : "";
}

function formatTelegram(value: string) {
  const body = value
    .replace(/https?:\/\/t\.me\//i, "")
    .replace(/[^a-zA-Z0-9_]/g, "")
    .slice(0, 32);
  return body ? `@${body}` : "";
}

function validContact(channel: Channel, contact: string, dial: string, national: string) {
  if (channel === "telegram") return /^@[a-zA-Z][a-zA-Z0-9_]{4,31}$/.test(contact);
  const meta = dialMeta(dial);
  const digits = contact.replace(/\D/g, "");
  return national.length >= meta.min && national.length <= meta.max && digits.length >= 8 && digits.length <= 15;
}
