import { useState } from "react";
import { ArrowLeft, ArrowRight, Check, Phone } from "lucide-react";
import { PHONE_DISPLAY, PHONE_E164, type Lang } from "@/data/site";

const homeOf = { ru: "/", en: "/en", sr: "/sr" } as const;

const slides = [
  { src: "/photos/pinterest/living.jpg", title: { ru: "Гостиная", en: "Living room", sr: "Dnevna soba" } },
  { src: "/photos/pinterest/kitchen.jpg", title: { ru: "Кухня", en: "Kitchen", sr: "Kuhinja" } },
  { src: "/photos/pinterest/bath.jpg", title: { ru: "Ванная", en: "Bathroom", sr: "Kupatilo" } },
  { src: "/photos/pinterest/bedroom.jpg", title: { ru: "Спальня", en: "Bedroom", sr: "Spavaća soba" } },
];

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
    cta: "Записаться на замер",
    formLead: "Телефон или Telegram — перезвоним и обсудим референсы.",
    sent: "Заявка ушла. Напишем в ближайшее время.",
  },
  en: {
    kicker: "An interior like on Pinterest",
    h1: "Renovation like on Pinterest",
    lead: "We collect references, turn them into real materials, and make the apartment look like the picture. Belgrade and Novi Sad.",
    stages: "How it works",
    cta: "Book a measure",
    formLead: "Phone or Telegram — we’ll call and talk through the references.",
    sent: "Request sent. We’ll write back shortly.",
  },
  sr: {
    kicker: "Enterijer kao na Pinterestu",
    h1: "Renoviranje kao na Pinterestu",
    lead: "Skupljamo reference, pretvaramo ih u stvarne materijale i pravimo stan koji izgleda kao na slici. Beograd i Novi Sad.",
    stages: "Kako radi",
    cta: "Zakažite merenje",
    formLead: "Telefon ili Telegram — javićemo se i proći ćemo reference.",
    sent: "Zahtev je poslat. Javićemo se uskoro.",
  },
};

function Slider() {
  const [index, setIndex] = useState(0);
  const slide = slides[index];
  const prev = () => setIndex((i) => (i === 0 ? slides.length - 1 : i - 1));
  const next = () => setIndex((i) => (i === slides.length - 1 ? 0 : i + 1));

  return (
    <div className="relative mt-8 overflow-hidden rounded-card bg-ink">
      <img src={slide.src} alt={slide.title.ru} className="aspect-[16/9] w-full object-cover" />
      <div className="absolute inset-x-0 bottom-0 flex items-end justify-between bg-gradient-to-t from-black/60 to-transparent p-4">
        <span className="font-display text-lg font-bold text-white">{slide.title.ru}</span>
        <div className="flex gap-2">
          <button type="button" onClick={prev} className="grid size-10 place-items-center rounded-full bg-white/90 text-ink" aria-label="Prev">
            <ArrowLeft className="size-5" />
          </button>
          <button type="button" onClick={next} className="grid size-10 place-items-center rounded-full bg-white/90 text-ink" aria-label="Next">
            <ArrowRight className="size-5" />
          </button>
        </div>
      </div>
      <div className="absolute bottom-4 left-1/2 flex -translate-x-1/2 gap-1.5">
        {slides.map((_, i) => (
          <button key={i} type="button" onClick={() => setIndex(i)} className={`size-2 rounded-full ${i === index ? "bg-white" : "bg-white/40"}`} aria-label={`Slide ${i + 1}`} />
        ))}
      </div>
    </div>
  );
}

function Form({ lang }: { lang: Lang }) {
  const c = copy[lang];
  const [contact, setContact] = useState("");
  const [state, setState] = useState<"idle" | "sending" | "sent" | "error">("idle");

  async function submit(event: React.FormEvent) {
    event.preventDefault();
    const value = contact.trim();
    const channel = value.startsWith("@") ? "telegram" : "phone";
    const normalized = channel === "phone" && !value.startsWith("+") ? `+${value.replace(/\D/g, "")}` : value;
    setState("sending");
    try {
      const { sendLead } = await import("@/lib/lead");
      const result = await sendLead({ data: { channel, contact: normalized, comment: "Pinterest landing", quote: "pinterest" } });
      setState(result.ok ? "sent" : "error");
    } catch {
      setState("error");
    }
  }

  return (
    <form onSubmit={submit} className="mt-8 grid gap-3 rounded-card border border-line bg-cream p-5">
      <p className="text-sm text-muted">{c.formLead}</p>
      <input
        required
        value={contact}
        onChange={(event) => setContact(event.target.value)}
        placeholder="+381 … или @telegram"
        className="h-12 rounded-2xl border border-line bg-paper px-4"
        autoComplete="tel"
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
      <main className="mx-auto max-w-3xl px-5 py-12">
        <p className="text-sm font-semibold uppercase tracking-widest text-copper">{c.kicker}</p>
        <h1 className="mt-3 font-display text-4xl font-bold">{c.h1}</h1>
        <p className="mt-4 text-lg text-muted">{c.lead}</p>

        <Slider />

        <h2 className="mt-12 font-display text-3xl font-bold">{c.stages}</h2>
        <ol className="mt-6 grid gap-4">
          {list.map((stage, index) => (
            <li key={stage.title} className="flex gap-4 rounded-card border border-line bg-cream p-5">
              <span className="grid size-8 shrink-0 place-items-center rounded-full bg-ink font-display text-sm font-bold text-cream">{index + 1}</span>
              <div>
                <h3 className="font-display text-lg font-bold">{stage.title}</h3>
                <p className="mt-1 text-muted">{stage.text}</p>
              </div>
            </li>
          ))}
        </ol>

        <Form lang={lang} />

        <ul className="mt-8 flex flex-wrap gap-3 text-sm text-muted">
          <li className="inline-flex items-center gap-1"><Check className="size-4 text-copper" /> Белград и Нови-Сад</li>
          <li className="inline-flex items-center gap-1"><Check className="size-4 text-copper" /> 50/50 по этапам</li>
          <li className="inline-flex items-center gap-1"><Check className="size-4 text-copper" /> Замер бесплатно</li>
        </ul>
      </main>
    </div>
  );
}
