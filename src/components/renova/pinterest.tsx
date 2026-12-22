import { useState, useEffect } from "react";
import { ArrowLeft, ArrowRight, Check, KeyRound, Phone, Wallet } from "lucide-react";
import { PHONE_DISPLAY, PHONE_E164, type Lang } from "@/data/site";

const homeOf = { ru: "/", en: "/en", sr: "/sr" } as const;

const heroSlides = [
  { src: "/photos/pinterest/living.jpg", alt: "Living room" },
  { src: "/photos/pinterest/kitchen.jpg", alt: "Kitchen" },
  { src: "/photos/pinterest/bath.jpg", alt: "Bathroom" },
  { src: "/photos/pinterest/bedroom.jpg", alt: "Bedroom" },
];

function HeroSlider() {
  const [index, setIndex] = useState(0);
  const [startX, setStartX] = useState<number | null>(null);
  const prev = () => setIndex((i) => (i === 0 ? heroSlides.length - 1 : i - 1));
  const next = () => setIndex((i) => (i === heroSlides.length - 1 ? 0 : i + 1));

  function onTouchStart(event: React.TouchEvent) {
    setStartX(event.touches[0].clientX);
  }
  function onTouchEnd(event: React.TouchEvent) {
    if (startX === null) return;
    const diff = event.changedTouches[0].clientX - startX;
    if (diff > 40) prev();
    else if (diff < -40) next();
    setStartX(null);
  }

  return (
    <div className="relative mt-6 overflow-hidden rounded-card bg-ink" onTouchStart={onTouchStart} onTouchEnd={onTouchEnd}>
      <img src={heroSlides[index].src} alt={heroSlides[index].alt} className="aspect-[4/3] w-full object-cover sm:aspect-[16/9]" />
      <div className="absolute inset-x-0 bottom-0 flex items-center justify-between bg-gradient-to-t from-black/50 to-transparent p-4">
        <div className="flex gap-1.5">
          {heroSlides.map((_, i) => (
            <button key={i} type="button" onClick={() => setIndex(i)} className={`size-2 rounded-full ${i === index ? "bg-white" : "bg-white/40"}`} aria-label={`Slide ${i + 1}`} />
          ))}
        </div>
        <div className="flex gap-2">
          <button type="button" onClick={prev} className="grid size-10 place-items-center rounded-full bg-white/90 text-ink" aria-label="Prev"><ArrowLeft className="size-5" /></button>
          <button type="button" onClick={next} className="grid size-10 place-items-center rounded-full bg-white/90 text-ink" aria-label="Next"><ArrowRight className="size-5" /></button>
        </div>
      </div>
    </div>
  );
}

// Public Pinterest boards with interior inspiration. Replace with your own boards.
const board = "https://www.pinterest.com/limmeco/%D0%B8%D0%BD%D1%82%D0%B5%D1%80%D1%8C%D0%B5%D1%80-%D0%BA%D0%B2%D0%B0%D1%80%D1%82%D0%B8%D1%80%D1%8B/";
const homeBoard = "https://www.pinterest.com/limmeco/%D0%B8%D0%BD%D1%82%D0%B5%D1%80%D1%8C%D0%B5%D1%80-%D0%B4%D0%BE%D0%BC%D0%B0/";

const stages = {
  ru: [
    { title: "Сбор референсов", text: "Смотрим Pinterest вместе. Отбираем 10–15 картинок, которые нравятся. Фиксируем, что именно цепляет: цвет, свет, мебель, фактура." },
    { title: "Разбор по материалам", text: "Переводим картинки в реальные материалы. Плитка, краска, пол, свет — что можно купить в Белграде и сколько это стоит." },
    { title: "Смета под стиль", text: "Считаем работы и материалы. Показываем, где можно сэкономить без потери вида, а где лучше не экономить." },
    { title: "Работы по этапам", text: "Делаем под ключ или по этапам. Фотоотчёт, приёмка каждого этапа, 50% до и 50% после." },
    { title: "Финальная сборка", text: "Расставляем свет, текстиль, мелочи. Делаем так, чтобы квартира выглядела как на картинке, а не «почти»." },
  ],
  en: [
    { title: "Collect references", text: "We look at Pinterest together. Pick 10–15 images you like. Note what catches you: colour, light, furniture, texture." },
    { title: "Translate to materials", text: "Turn the images into real materials. Tile, paint, floor, light — what you can buy in Belgrade and what it costs." },
    { title: "Quote for the look", text: "We price labour and materials. Show where you can save without losing the look, and where not to." },
    { title: "Work in stages", text: "Turnkey or by stage. Photo updates, acceptance of each stage, 50% before and 50% after." },
    { title: "Final styling", text: "We place light, textiles, details. Make the apartment look like the picture, not ‘almost’." },
  ],
  sr: [
    { title: "Sakupljanje referenci", text: "Gledamo Pinterest zajedno. Biramo 10–15 slika koje vam se sviđaju. Beležimo šta vas privlači: boja, svetlo, nameštaj, tekstura." },
    { title: "Prevod u materijale", text: "Pretvaramo slike u stvarne materijale. Pločice, boja, pod, svetlo — šta se može kupiti u Beogradu i koliko košta." },
    { title: "Predračun za stil", text: "Računamo rad i materijal. Pokazujemo gde se može uštedeti bez gubitka izgleda, a gde ne." },
    { title: "Radovi po fazama", text: "Ključ u ruke ili po fazama. Foto-izveštaj, prijem svake faze, 50% pre i 50% posle." },
    { title: "Finalno stilizovanje", text: "Raspoređujemo svetlo, tekstil, detalje. Da stan izgleda kao na slici, a ne ‘skoro’." },
  ],
};

const copy = {
  ru: {
    kicker: "Интерьер как на Pinterest",
    h1: "Ремонт как в Pinterest",
    lead: "Соберём референсы, переведём их в реальные материалы и сделаем квартиру, которая выглядит как на картинке. Белград и Нови-Сад.",
    stages: "Как это работает",
    boards: "Референсы с Pinterest",
    cta: "Хочу так же",
    formLead: "Телефон или Telegram — перезвоним и обсудим референсы.",
    sent: "Заявка ушла. Напишем в ближайшее время.",
  },
  en: {
    kicker: "An interior like on Pinterest",
    h1: "Renovation like on Pinterest",
    lead: "We collect references, turn them into real materials, and make the apartment look like the picture. Belgrade and Novi Sad.",
    stages: "How it works",
    boards: "References from Pinterest",
    cta: "I want the same",
    formLead: "Phone or Telegram — we’ll call and talk through the references.",
    sent: "Request sent. We’ll write back shortly.",
  },
  sr: {
    kicker: "Enterijer kao na Pinterestu",
    h1: "Renoviranje kao na Pinterestu",
    lead: "Skupljamo reference, pretvaramo ih u stvarne materijale i pravimo stan koji izgleda kao na slici. Beograd i Novi Sad.",
    stages: "Kako radi",
    boards: "Reference sa Pinteresta",
    cta: "Hoću isto",
    formLead: "Telefon ili Telegram — javićemo se i proći ćemo reference.",
    sent: "Zahtev je poslat. Javićemo se uskoro.",
  },
};

function PinterestPins({ lang }: { lang: Lang }) {
  const [el, setEl] = useState<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!el) return;
    let cancelled = false;

    function build() {
      if (cancelled) return;
      const w = window as unknown as { PinUtils?: { build: () => void } };
      if (w.PinUtils) w.PinUtils.build();
    }

    const existing = document.querySelector('script[src*="pinit.js"]') as HTMLScriptElement | null;
    if (existing && (window as unknown as { PinUtils?: unknown }).PinUtils) {
      build();
    } else if (existing) {
      existing.addEventListener("load", build);
    } else {
      const script = document.createElement("script");
      script.src = "https://assets.pinterest.com/js/pinit.js";
      script.async = true;
      script.defer = true;
      script.onload = build;
      document.body.appendChild(script);
    }

    return () => { cancelled = true; };
  }, [el]);

  return (
    <div ref={setEl} className="mt-8 pinterest-hide-profile">
      <style>{`
        .pinterest-hide-profile span[class*="_hd"],
        .pinterest-hide-profile span[class*="_header"],
        .pinterest-hide-profile [data-pin-log="embed_header"],
        .pinterest-hide-profile > span > span:first-child > a,
        .pinterest-hide-profile > a + span > span:first-child {
          display: none !important;
        }
        .pinterest-hide-profile span[class*="_bd"],
        .pinterest-hide-profile > span > span:last-child {
          margin-top: 0 !important;
        }
        .pinterest-card {
          overflow: hidden;
          border-radius: 1.25rem;
          border: 1px solid var(--color-line, #e5e2dc);
          background: var(--color-cream, #f7f4ef);
          min-height: 200px;
        }
        .pinterest-card > span,
        .pinterest-card > a + span {
          display: block !important;
          width: 100% !important;
        }
      `}</style>

      <div className="pinterest-card">
        <a
          data-pin-do="embedBoard"
          data-pin-board-width="900"
          data-pin-scale-height="360"
          data-pin-scale-width="100"
          href={board}
          className="block"
        />
      </div>

      <h2 className="mt-10 font-display text-2xl font-bold sm:text-3xl">{lang === "ru" ? "Интерьер дома" : lang === "sr" ? "Enterijer kuće" : "Home interior"}</h2>
      <div className="mt-4 pinterest-card">
        <a
          data-pin-do="embedBoard"
          data-pin-board-width="900"
          data-pin-scale-height="280"
          data-pin-scale-width="100"
          href={homeBoard}
          className="block"
        />
      </div>
    </div>
  );
}
    <div className="mt-8 pinterest-hide-profile">
      <style>{`
        .pinterest-hide-profile span[class*="_hd"],
        .pinterest-hide-profile span[class*="_header"],
        .pinterest-hide-profile [data-pin-log="embed_header"],
        .pinterest-hide-profile > span > span:first-child > a,
        .pinterest-hide-profile > a + span > span:first-child {
          display: none !important;
        }
        .pinterest-hide-profile span[class*="_bd"],
        .pinterest-hide-profile > span > span:last-child {
          margin-top: 0 !important;
        }
        .pinterest-card {
          overflow: hidden;
          border-radius: 1.25rem;
          border: 1px solid var(--color-line, #e5e2dc);
          background: var(--color-cream, #f7f4ef);
        }
        .pinterest-card > span,
        .pinterest-card > a + span {
          display: block !important;
          width: 100% !important;
        }
      `}</style>

      <div className="pinterest-card">
        <a
          data-pin-do="embedBoard"
          data-pin-board-width="900"
          data-pin-scale-height="360"
          data-pin-scale-width="100"
          href={board}
          className="block"
        />
      </div>

      <h2 className="mt-10 font-display text-2xl font-bold sm:text-3xl">{lang === "ru" ? "Интерьер дома" : lang === "sr" ? "Enterijer kuće" : "Home interior"}</h2>
      <div className="mt-4 pinterest-card">
        <a
          data-pin-do="embedBoard"
          data-pin-board-width="900"
          data-pin-scale-height="280"
          data-pin-scale-width="100"
          href={homeBoard}
          className="block"
        />
      </div>
    </div>
  );
}
    </div>
  );
}

function Form({ lang }: { lang: Lang }) {
  const c = copy[lang];
  const [contact, setContact] = useState("");
  const [note, setNote] = useState("");
  const [pinUrl, setPinUrl] = useState("");
  const [pins, setPins] = useState<string[]>([]);
  const [state, setState] = useState<"idle" | "sending" | "sent" | "error">("idle");

  function addPin() {
    const value = pinUrl.trim();
    if (!value) return;
    const normalized = value.startsWith("http") ? value : `https://www.pinterest.com/search/pins/?q=${encodeURIComponent(value)}`;
    if (!pins.includes(normalized)) setPins((current) => [...current, normalized]);
    setPinUrl("");
  }

  function removePin(url: string) {
    setPins((current) => current.filter((item) => item !== url));
  }

  async function submit(event: React.FormEvent) {
    event.preventDefault();
    const value = contact.trim();
    const channel = value.startsWith("@") ? "telegram" : "phone";
    const normalized = channel === "phone" && !value.startsWith("+") ? `+${value.replace(/\D/g, "")}` : value;
    const refs = pins.length ? `Референсы:\n${pins.join("\n")}` : "";
    const comment = [note.trim(), refs].filter(Boolean).join("\n\n");
    setState("sending");
    try {
      const { sendLead } = await import("@/lib/lead");
      const result = await sendLead({ data: { channel, contact: normalized, comment, quote: "pinterest" } });
      setState(result.ok ? "sent" : "error");
    } catch {
      setState("error");
    }
  }

  return (
    <form id="request" onSubmit={submit} className="mt-10 grid gap-4 rounded-card border border-line bg-cream p-5">
      <div>
        <p className="font-display text-lg font-bold">{lang === "ru" ? "Референсы с Pinterest" : lang === "sr" ? "Reference sa Pinteresta" : "Pinterest references"}</p>
        <p className="mt-1 text-sm text-muted">{lang === "ru" ? "Вставьте ссылку на пин или найдите на Pinterest и скопируйте." : lang === "sr" ? "Nalepite link pina ili pronađite na Pinterestu i kopirajte." : "Paste a pin link, or search on Pinterest and copy it."}</p>
        <div className="mt-3 flex gap-2">
          <input
            value={pinUrl}
            onChange={(event) => setPinUrl(event.target.value)}
            onKeyDown={(event) => { if (event.key === "Enter") { event.preventDefault(); addPin(); } }}
            placeholder="https://www.pinterest.com/pin/…"
            className="h-11 flex-1 rounded-2xl border border-line bg-paper px-4 text-sm"
          />
          <button type="button" onClick={addPin} className="h-11 rounded-full bg-ink px-4 text-sm font-semibold text-cream">{lang === "ru" ? "Добавить" : lang === "sr" ? "Dodaj" : "Add"}</button>
        </div>
        <a href="https://www.pinterest.com/search/pins/?q=interior" target="_blank" rel="noreferrer" className="mt-2 inline-block text-sm font-semibold text-copper-text">
          {lang === "ru" ? "Искать на Pinterest →" : lang === "sr" ? "Traži na Pinterestu →" : "Search on Pinterest →"}
        </a>
        {pins.length ? (
          <ul className="mt-3 grid gap-2">
            {pins.map((url) => (
              <li key={url} className="flex items-center justify-between gap-2 rounded-xl border border-line bg-paper px-3 py-2 text-sm">
                <a href={url} target="_blank" rel="noreferrer" className="truncate text-copper-text">{url}</a>
                <button type="button" onClick={() => removePin(url)} className="shrink-0 text-muted" aria-label="Remove">×</button>
              </li>
            ))}
          </ul>
        ) : null}
      </div>
      <p className="text-sm text-muted">{c.formLead}</p>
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
        placeholder={lang === "ru" ? "Что нужно сделать" : lang === "sr" ? "Šta treba uraditi" : "What you need done"}
        className="rounded-2xl border border-line bg-paper px-4 py-3"
      />
      <button type="submit" disabled={state === "sending"} className="h-12 rounded-full bg-copper font-semibold text-cream">
        {state === "sending" ? "…" : c.cta}
      </button>
      {state === "sent" ? <p className="text-sm font-semibold">{c.sent}</p> : null}
      {state === "error" ? <p className="text-sm text-copper">@alekseichernovv</p> : null}
    </form>
  );
}

export function PinterestLanding({ lang }: { lang: Lang }) {
  const c = copy[lang];
  const list = stages[lang];
  const path = lang === "ru" ? "/pinterest" : `/${lang}/pinterest`;
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: lang === "ru" ? "Ремонт квартиры как в Pinterest" : lang === "sr" ? "Renoviranje stana kao na Pinterestu" : "Apartment renovation like on Pinterest",
    provider: { "@type": "LocalBusiness", name: "NOVA", telephone: "+381637550611", areaServed: ["Belgrade", "Novi Sad"] },
    areaServed: { "@type": "Country", name: "Serbia" },
    url: `https://renovaserbia.team${path}`,
    description: c.lead,
  };

  return (
    <div className="min-h-screen bg-paper text-ink">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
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
        <h1 className="mt-3 flex flex-wrap items-center gap-3 font-display text-4xl font-bold leading-tight sm:text-5xl">
          {lang === "ru" ? "Ремонт как в" : lang === "sr" ? "Renoviranje kao na" : "Renovation like on"}
          <img src="/pinterest-logo.svg" alt="Pinterest" className="h-8 sm:h-10" />
        </h1>
        <p className="mt-4 max-w-xl text-lg leading-relaxed text-muted">{c.lead}</p>

        <HeroSlider />

        <a href="#request" className="mt-6 flex h-12 items-center justify-center rounded-full bg-copper font-semibold text-cream">
          {c.cta}
        </a>

        <ul className="mt-6 flex flex-wrap gap-2">
          {(lang === "ru" ? ["Белград и Нови-Сад", "50/50 по этапам", "Замер бесплатно"] : lang === "sr" ? ["Beograd i Novi Sad", "50/50 po fazama", "Merenje besplatno"] : ["Belgrade and Novi Sad", "50/50 by stage", "Measure free"]).map((item) => (
            <li key={item} className="inline-flex items-center gap-1.5 rounded-full border border-line bg-cream px-3 py-1.5 text-sm">
              <Check className="size-3.5 text-copper" />
              {item}
            </li>
          ))}
        </ul>

        <h2 className="mt-12 font-display text-2xl font-bold sm:text-3xl">{lang === "ru" ? "Интерьер квартиры" : lang === "sr" ? "Enterijer stana" : "Apartment interior"}</h2>
        <PinterestPins lang={lang} />

        <a href="#request" className="mt-6 flex h-12 items-center justify-center rounded-full bg-copper font-semibold text-cream">
          {c.cta}
        </a>

        <h2 className="mt-14 font-display text-2xl font-bold sm:text-3xl">{c.stages}</h2>
        <ol className="mt-5 grid gap-3">
          {list.map((stage, index) => (
            <li key={stage.title} className="flex gap-4 rounded-card border border-line bg-cream p-4">
              <span className="grid size-9 shrink-0 place-items-center rounded-full bg-ink font-display text-sm font-bold text-cream">{index + 1}</span>
              <div className="min-w-0">
                <h3 className="font-display text-lg font-bold">{stage.title}</h3>
                <p className="mt-1 text-sm leading-relaxed text-muted">{stage.text}</p>
              </div>
            </li>
          ))}
        </ol>

        <section className="mt-10 rounded-card bg-ink p-6 text-cream">
          <KeyRound className="size-8 text-copper" />
          <h2 className="mt-3 font-display text-2xl font-bold">{lang === "ru" ? "Воплотим мечту под ключ" : lang === "sr" ? "Ostvarujemo san ključ u ruke" : "We'll make the dream turnkey"}</h2>
          <p className="mt-3 leading-relaxed text-sand">{lang === "ru" ? "От референса до ключей. Берём на себя демонтаж, электрику, сантехнику, штукатурку, плитку, покраску и финальную сборку. Вам остаётся выбрать картинку и принять работу." : lang === "sr" ? "Od reference do ključeva. Preuzimamo demontažu, elektriku, vodovod, malter, pločice, krečenje i finalno stilizovanje. Vama ostaje da izaberete sliku i primite rad." : "From reference to keys. We handle demolition, electrics, plumbing, plaster, tile, paint and final styling. You pick the picture and accept the work."}</p>
        </section>

        <section className="mt-10 rounded-card border border-copper/30 bg-copper/5 p-6">
          <Wallet className="size-8 text-copper" />
          <h2 className="mt-3 font-display text-2xl font-bold">{lang === "ru" ? "Думаете, это дорого?" : lang === "sr" ? "Mislite da je skupo?" : "Think it's expensive?"}</h2>
          <p className="mt-3 leading-relaxed text-muted">{lang === "ru" ? "Подберём решения под ваш бюджет. Покажем, где можно сэкономить без потери вида, а где лучше не экономить. Смета прозрачная — видите, за что платите." : lang === "sr" ? "Odabraćemo rešenja za vaš budžet. Pokazaćemo gde se može uštedeti bez gubitka izgleda, a gde ne. Predračun je jasan — vidite za šta plaćate." : "We'll pick solutions for your budget. We'll show where you can save without losing the look, and where not to. The quote is clear — you see what you pay for."}</p>
        </section>

        <Form lang={lang} />
      </main>

      <div className="fixed inset-x-0 bottom-0 z-30 border-t border-line bg-paper/95 p-3 backdrop-blur sm:hidden">
        <a href="#request" className="flex h-12 items-center justify-center rounded-full bg-copper font-semibold text-cream">
          {c.cta}
        </a>
      </div>

      <footer className="border-t border-line">
        <div className="mx-auto flex max-w-3xl flex-col gap-2 px-5 py-8 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="font-display font-bold">NOVA</p>
            <p className="text-sm text-muted">{lang === "ru" ? "Ремонт квартир в Белграде и Нови-Саде" : lang === "sr" ? "Renoviranje stanova u Beogradu i Novom Sadu" : "Apartment renovation in Belgrade and Novi Sad"}</p>
          </div>
          <a href={`tel:+${PHONE_E164}`} className="text-sm font-semibold text-copper-text">{PHONE_DISPLAY}</a>
        </div>
        <p className="mx-auto max-w-3xl border-t border-line px-5 py-4 text-xs text-muted">
          © {new Date().getFullYear()} NOVA. {lang === "ru" ? "Все права защищены." : lang === "sr" ? "Sva prava zadržana." : "All rights reserved."}
        </p>
      </footer>
    </div>
  );
}
