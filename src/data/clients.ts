import type { Lang } from "@/data/site";

export const clientsPath = (lang: Lang) => (lang === "ru" ? "/clients" : `/${lang}/clients`);
export const lightPath = (lang: Lang) => `${clientsPath(lang)}/light`;
export const estimatePath = (lang: Lang) => `${clientsPath(lang)}/estimate`;

type Copy = {
  nav: string;
  title: string;
  lead: string;
  meta: string;
  description: string;
};

export const clientsCopy: Record<Lang, Copy> = {
  ru: {
    nav: "Клиентам",
    title: "Страницы для клиентов",
    lead: "Расчёты и предложения под конкретную задачу. Можно кидать ссылку в рекламу или агентствам.",
    meta: "Клиентам — NOVA",
    description: "Калькулятор счёта за свет и смета ремонта для объявления о продаже. NOVA, Белград и Нови-Сад.",
  },
  en: {
    nav: "For clients",
    title: "Pages for clients",
    lead: "Calculators and offers for a specific job. Share the link in ads or with agencies.",
    meta: "For clients — NOVA",
    description: "Electricity bill calculator and a renovation estimate for a sale listing. NOVA, Belgrade and Novi Sad.",
  },
  sr: {
    nav: "Klijentima",
    title: "Stranice za klijente",
    lead: "Računice i ponude za konkretan zadatak. Link možete poslati u oglas ili agenciji.",
    meta: "Klijentima — NOVA",
    description: "Kalkulator računa za struju i predračun renoviranja za oglas. NOVA, Beograd i Novi Sad.",
  },
};

export const lightCopy = {
  ru: {
    kicker: "До решения по тарифу",
    h1: "Счёт за свет меньше — до подорожания",
    lead: "EPS попросил поднять тариф для домохозяйств на 21,8%. Пока регулятор решает, можно успеть с быстрыми работами на 1–2 дня.",
    note: "Цифры — ориентир по энергии, без сети и налогов. Красная зона — от 1 200 кВт·ч в месяц.",
    kwh: "Расход в месяц, кВт·ч",
    now: "Сейчас",
    after: "После +21,8%",
    zone: "Зона",
    green: "зелёная",
    blue: "синяя",
    red: "красная",
    year: "в год разница",
    works: "Что делаем быстро",
    items: [
      ["Окна", "уплотнить или отрегулировать створки", "80–200 €"],
      ["Таймеры", "терморегуляторы и таймеры на ТА-печь и бойлер", "40–120 €"],
      ["Кондиционер", "инверторный вместо обогревателя", "700–1 500 €"],
      ["Откосы", "утеплить откосы у окон", "60–180 €"],
    ],
    cta: "Вызвать мастера",
    formLead: "Город, что нужно сделать, контакт. Заявка уйдёт в Telegram.",
  },
  en: {
    kicker: "Before the tariff decision",
    h1: "A smaller power bill — before the rise",
    lead: "EPS has asked for a 21.8% rise for households. While the regulator decides, quick jobs of one or two days still help.",
    note: "Figures are an energy-only guide, without network charges or tax. The red band starts at 1,200 kWh a month.",
    kwh: "Monthly use, kWh",
    now: "Now",
    after: "After +21.8%",
    zone: "Band",
    green: "green",
    blue: "blue",
    red: "red",
    year: "a year of difference",
    works: "Quick jobs",
    items: [
      ["Windows", "seal or adjust the sashes", "€80–200"],
      ["Timers", "thermostats and timers on storage heaters and the boiler", "€40–120"],
      ["Air conditioner", "an inverter unit instead of a heater", "€700–1,500"],
      ["Reveals", "insulate the window reveals", "€60–180"],
    ],
    cta: "Call a fitter",
    formLead: "City, what you need, a contact. The enquiry goes to Telegram.",
  },
  sr: {
    kicker: "Pre odluke o tarifi",
    h1: "Manji račun za struju — pre poskupljenja",
    lead: "EPS je tražio rast tarife za domaćinstva od 21,8%. Dok regulator odlučuje, brzi radovi od 1–2 dana i dalje pomažu.",
    note: "Brojevi su orijentir samo za energiju, bez mreže i poreza. Crvena zona počinje od 1 200 kWh mesečno.",
    kwh: "Potrošnja mesečno, kWh",
    now: "Sada",
    after: "Posle +21,8%",
    zone: "Zona",
    green: "zelena",
    blue: "plava",
    red: "crvena",
    year: "razlika na godinu",
    works: "Šta radimo brzo",
    items: [
      ["Prozori", "zaptivanje ili podešavanje krila", "80–200 €"],
      ["Tajmeri", "termostati i tajmeri na TA peć i bojler", "40–120 €"],
      ["Klima", "inverter umesto grejalice", "700–1 500 €"],
      ["Špalete", "izolacija špaleta", "60–180 €"],
    ],
    cta: "Pozovi majstora",
    formLead: "Grad, šta treba, kontakt. Upit ide na Telegram.",
  },
} as const;

export const estimateCopy = {
  ru: {
    kicker: "Для агентств",
    h1: "Смета ремонта к объявлению о продаже",
    lead: "Покупателя старого фонда пугает неизвестная цена ремонта. Даём агентству бесплатно 2–3 варианта сметы — косметика, средний, под ключ — чтобы приложить к объявлению или показу.",
    why: "Зачем агенту",
    points: [
      "Объявление с цифрой ремонта продаётся спокойнее: покупатель видит порядок цены.",
      "Смета бесплатная для агентства. Заказ на ремонт после покупки — наш.",
      "Три уровня, не одна цифра «от и до на всё».",
    ],
    levels: "Три уровня, только работа",
    rows: [
      ["Косметика", "покраска, пол, мелкая замена", "30–55 €/м²"],
      ["Средний", "стены, санузел, часть инженерии", "120–200 €/м²"],
      ["Под ключ", "демонтаж, инженерия, отделка", "250–400 €/м²"],
    ],
    foot: "Ориентир по рынку Белграда. Точную смету фиксируем после замера.",
    cta: "Запросить смету к объекту",
    formLead: "Агентство, адрес или ссылка на объявление, контакт.",
  },
  en: {
    kicker: "For agencies",
    h1: "A renovation quote for the sale listing",
    lead: "A buyer of an older flat is put off by an unknown renovation cost. We give the agency a free quote in two or three versions — cosmetic, mid, turnkey — to attach to the listing or the viewing.",
    why: "Why an agent wants it",
    points: [
      "A listing with a renovation figure sells more calmly: the buyer sees the order of cost.",
      "The quote is free for the agency. The renovation after the sale is ours.",
      "Three levels, not one vague range for everything.",
    ],
    levels: "Three levels, labour only",
    rows: [
      ["Cosmetic", "paint, floor, small replacements", "€30–55/m²"],
      ["Mid", "walls, bathroom, part of the services", "€120–200/m²"],
      ["Turnkey", "strip-out, services, finishes", "€250–400/m²"],
    ],
    foot: "A Belgrade market guide. We fix the real figure after a measure.",
    cta: "Ask for a quote on a flat",
    formLead: "Agency, address or listing link, contact.",
  },
  sr: {
    kicker: "Za agencije",
    h1: "Predračun renoviranja uz oglas",
    lead: "Kupca starogradnje plaši nepoznata cena radova. Agenciji dajemo besplatno 2–3 varijante — kozmetika, srednji, ključ u ruke — da ih priloži oglasu ili obilasku.",
    why: "Zašto agentu",
    points: [
      "Oglas sa cifrom renoviranja ide mirnije: kupac vidi red veličine.",
      "Predračun je besplatan za agenciju. Narudžbina posle kupovine je naša.",
      "Tri nivoa, ne jedna nejasna cifra za sve.",
    ],
    levels: "Tri nivoa, samo rad",
    rows: [
      ["Kozmetika", "krečenje, pod, sitna zamena", "30–55 €/m²"],
      ["Srednji", "zidovi, kupatilo, deo instalacija", "120–200 €/m²"],
      ["Ključ u ruke", "rušenje, instalacije, završnica", "250–400 €/m²"],
    ],
    foot: "Okvir za beogradsko tržište. Tačan iznos fiksiramo posle merenja.",
    cta: "Zatraži predračun za objekat",
    formLead: "Agencija, adresa ili link oglasa, kontakt.",
  },
} as const;

/** Energy-only guide, RSD/kWh. Red band from 1 200 kWh. */
export function bill(kwh: number) {
  const safe = Math.max(0, Math.min(5000, Math.round(kwh)));
  const bands = [
    { up: 350, rate: 10.5 },
    { up: 1200, rate: 15.8 },
    { up: Infinity, rate: 28 },
  ];
  let left = safe;
  let from = 0;
  let sum = 0;
  for (const band of bands) {
    const slice = Math.max(0, Math.min(left, band.up - from));
    sum += slice * band.rate;
    left -= slice;
    from = band.up;
    if (left <= 0) break;
  }
  const zone = safe <= 350 ? "green" : safe <= 1200 ? "blue" : "red";
  return { now: Math.round(sum), after: Math.round(sum * 1.218), zone, kwh: safe };
}
