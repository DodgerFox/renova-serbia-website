import { useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, Check, KeyRound, Phone, Wallet } from "lucide-react";
import type { Lang } from "@/data/site";
import { PHONE_DISPLAY, PHONE_E164 } from "@/data/site-shared";

const homeOf = { ru: "/", en: "/en", sr: "/sr" } as const;

const heroSlides = [
  { src: "/photos/pinterest/living.jpg" },
  { src: "/photos/pinterest/kitchen.jpg" },
  { src: "/photos/pinterest/bath.jpg" },
  { src: "/photos/pinterest/bedroom.jpg" },
];

// React 19 turns this srcset/sizes + fetchPriority into a matching <link rel=preload imagesrcset imagesizes fetchpriority=high>.
// Every slide has 480–1600w WebP variants. 1600w covers the 728 px slide at DPR 2 (1456 px), so retina tablets/desktops no longer fall back to the JPEG.
const slideSrcSet = (src: string) => {
  const base = src.replace(/\.jpg$/, "");
  return `${base}-480.webp 480w, ${base}-768.webp 768w, ${base}-960.webp 960w, ${base}-1280.webp 1280w, ${base}-1600.webp 1600w, ${src} 1792w`;
};
export const heroLcpSrcSet = slideSrcSet(heroSlides[0].src);
/** main is max-w-3xl (768 px) with px-5 (20 px each side). */
export const heroLcpSizes = "(min-width: 768px) 728px, calc(100vw - 40px)";

const galleryLabels: Record<Lang, { close: string; prev: string; next: string; slide: string; gallery: string }> = {
  ru: { close: "Закрыть галерею", prev: "Предыдущее фото", next: "Следующее фото", slide: "Слайд", gallery: "Интерьерные референсы" },
  en: { close: "Close gallery", prev: "Previous photo", next: "Next photo", slide: "Slide", gallery: "Interior references" },
  sr: { close: "Zatvori galeriju", prev: "Prethodna fotografija", next: "Sledeća fotografija", slide: "Slajd", gallery: "Reference enterijera" },
};

const slideAlts: Record<Lang, string[]> = {
  ru: ["Гостиная", "Кухня", "Ванная", "Спальня"],
  en: ["Living room", "Kitchen", "Bathroom", "Bedroom"],
  sr: ["Dnevna soba", "Kuhinja", "Kupatilo", "Spavaća soba"],
};

function HeroSlider({ lang }: { lang: Lang }) {
  const labels = galleryLabels[lang];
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
      <img
        src={heroSlides[index].src}
        // Slides get a 480–1600w WebP instead of the 1792 px JPEG; only the first slide (LCP) is high priority.
        srcSet={slideSrcSet(heroSlides[index].src)}
        sizes={heroLcpSizes}
        fetchPriority={index === 0 ? "high" : undefined}
        alt={slideAlts[lang][index]}
        width={1792}
        height={1008}
        className="aspect-[4/3] w-full object-cover sm:aspect-[16/9]"
      />
      <div className="absolute inset-x-0 bottom-0 flex items-center justify-between bg-gradient-to-t from-black/50 to-transparent p-4">
        <div className="-my-2 -ml-2 flex gap-0">
          {heroSlides.map((_, i) => (
            // 24×24 hit area (Lighthouse target-size) around the same 8 px dot; negative margins keep the first dot in place. The 24 px hit areas sit edge to edge: overlapping them makes Lighthouse count them as obscured, so the dot centres move from 14 px to 24 px apart.
            <button key={i} type="button" onClick={() => setIndex(i)} className="grid size-6 place-items-center rounded-full" aria-label={`${labels.slide} ${i + 1}`} aria-current={i === index ? "true" : undefined}>
              <span className={`size-2 rounded-full ${i === index ? "bg-white" : "bg-white/40"}`} />
            </button>
          ))}
        </div>
        <div className="flex gap-2">
          <button type="button" onClick={prev} className="grid size-10 place-items-center rounded-full bg-white/90 text-ink" aria-label={labels.prev}><ArrowLeft className="size-5" /></button>
          <button type="button" onClick={next} className="grid size-10 place-items-center rounded-full bg-white/90 text-ink" aria-label={labels.next}><ArrowRight className="size-5" /></button>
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

const pinSize: Record<string, [number, number]> = {
  "/pins/apt-0.webp": [236, 354],
  "/pins/apt-1.webp": [236, 353],
  "/pins/apt-2.webp": [236, 354],
  "/pins/apt-3.webp": [236, 354],
  "/pins/apt-4.webp": [236, 354],
  "/pins/apt-5.webp": [236, 354],
  "/pins/apt-6.webp": [236, 354],
  "/pins/apt-7.webp": [236, 354],
  "/pins/home-0.webp": [236, 354],
  "/pins/home-1.webp": [236, 354],
  "/pins/home-2.webp": [236, 354],
  "/pins/home-3.webp": [236, 343],
  "/pins/home-4.webp": [236, 325],
  "/pins/home-5.webp": [236, 420],
  "/pins/home-6.webp": [236, 353],
  "/pins/home-7.webp": [235, 355],
};

function pinAlt(lang: Lang, url: string) {
  const home = url.includes("/home-");
  if (lang === "ru") return home ? "Интерьерный референс дома" : "Интерьерный референс квартиры";
  if (lang === "sr") return home ? "Referenca enterijera kuće" : "Referenca enterijera stana";
  return home ? "Home interior reference" : "Apartment interior reference";
}

const pinGalleryUrls = [
  ...Array.from({ length: 8 }, (_, i) => "/pins/apt-" + i + ".webp"),
  ...Array.from({ length: 8 }, (_, i) => "/pins/home-" + i + ".webp"),
];

function PinterestPins({ lang }: { lang: Lang }) {
  const [open, setOpen] = useState<string | null>(null);
  const all = pinGalleryUrls;

  function masonry(prefix: string) {
    const urls = Array.from({ length: 8 }, (_, i) => `/pins/${prefix}-${i}.webp`);
    return (
      <div className="mt-4 columns-2 gap-4 sm:columns-3 lg:columns-4">
        {urls.map((url) => (
          <button key={url} type="button" onClick={() => setOpen(url)} className="mb-4 block w-full break-inside-avoid overflow-hidden rounded-2xl transition hover:opacity-90">
            <img src={url} alt={pinAlt(lang, url)} width={pinSize[url][0]} height={pinSize[url][1]} className="w-full" loading="lazy" />
          </button>
        ))}
      </div>
    );
  }

  const dialogRef = useRef<HTMLDivElement>(null);
  const isOpen = open !== null;
  const labels = galleryLabels[lang];

  useEffect(() => {
    if (!isOpen) return;
    const previousFocus = document.activeElement as HTMLElement | null;
    const dialog = dialogRef.current;
    dialog?.querySelector<HTMLButtonElement>("button")?.focus({ preventScroll: true });
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const urls = pinGalleryUrls;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(null);
      else if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
        event.preventDefault();
        const step = event.key === "ArrowLeft" ? -1 : 1;
        setOpen((value) => {
          if (!value) return value;
          return urls[urls.indexOf(value) + step] ?? value;
        });
      } else if (event.key === "Tab" && dialog) {
        const buttons = [...dialog.querySelectorAll<HTMLButtonElement>("button")];
        const first = buttons[0];
        const last = buttons[buttons.length - 1];
        if (event.shiftKey && (document.activeElement === first || !dialog.contains(document.activeElement))) {
          event.preventDefault();
          last?.focus();
        } else if (!event.shiftKey && (document.activeElement === last || !dialog.contains(document.activeElement))) {
          event.preventDefault();
          first?.focus();
        }
      }
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = previousOverflow;
      previousFocus?.focus({ preventScroll: true });
    };
  }, [isOpen]);

  const current = open ? all.indexOf(open) : -1;
  const prev = () => current > 0 && setOpen(all[current - 1]);
  const next = () => current < all.length - 1 && setOpen(all[current + 1]);

  return (
    <div className="mt-8">
      {masonry("apt")}
      <h2 className="mt-10 font-display text-2xl font-bold sm:text-3xl">{lang === "ru" ? "Интерьер дома" : lang === "sr" ? "Enterijer kuće" : "Home interior"}</h2>
      {masonry("home")}

      {open ? (
        <div ref={dialogRef} role="dialog" aria-modal="true" aria-label={labels.gallery} className="fixed inset-0 z-50 flex items-center justify-center bg-black/95" onClick={() => setOpen(null)}>
          <button type="button" onClick={() => setOpen(null)} className="absolute left-4 top-4 grid size-11 place-items-center rounded-full bg-white text-ink" aria-label={labels.close}>✕</button>
          <button type="button" onClick={(e) => { e.stopPropagation(); prev(); }} className="absolute left-4 top-1/2 grid size-12 -translate-y-1/2 place-items-center rounded-full bg-white/10 text-white hover:bg-white/20" aria-label={labels.prev}><ArrowLeft className="size-6" /></button>
          <img src={open} alt={pinAlt(lang, open)} width={pinSize[open][0]} height={pinSize[open][1]} className="max-h-[85vh] max-w-[85vw] rounded-2xl" onClick={(e) => e.stopPropagation()} />
          <button type="button" onClick={(e) => { e.stopPropagation(); next(); }} className="absolute right-4 top-1/2 grid size-12 -translate-y-1/2 place-items-center rounded-full bg-white/10 text-white hover:bg-white/20" aria-label={labels.next}><ArrowRight className="size-6" /></button>
        </div>
      ) : null}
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
          <img src="/pinterest-logo.svg" alt="Pinterest" width={826} height={209} className="h-8 w-auto sm:h-10" />
        </h1>
        <p className="mt-4 max-w-xl text-lg leading-relaxed text-muted">{c.lead}</p>

        <HeroSlider lang={lang} />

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
