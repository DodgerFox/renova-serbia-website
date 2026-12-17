import type { Lang } from "@/data/site";

/** Service landings (one city + one job each). Kept tiny so the home page, footer and articles can link without pulling the copy. */
export const serviceIds = [
  "bathroom-belgrade",
  "apartment-novi-sad",
  "tiling-belgrade",
  "painting-belgrade",
  "electrical-belgrade",
  "kitchen-belgrade",
  "cosmetic-belgrade",
  "plumbing-belgrade",
  "drywall-belgrade",
  "plastering-screed-belgrade",
  "demolition-belgrade",
  "bathroom-novi-sad",
] as const;

/** Landing page of a service, or the services hub. */
export type ServicePageId = ServiceId | "hub";

export const servicesHubPath = (lang: Lang) => (lang === "ru" ? "/services" : `/${lang}/services`);

/** Services shown directly in the home footer; the rest are one click away on the hub. */
export const footerServiceIds: readonly ServiceId[] = [
  "bathroom-belgrade",
  "apartment-novi-sad",
  "bathroom-novi-sad",
  "tiling-belgrade",
  "painting-belgrade",
  "kitchen-belgrade",
];
export type ServiceId = (typeof serviceIds)[number];

export const servicePath = (lang: Lang, id: ServiceId) => (lang === "ru" ? `/services/${id}` : `/${lang}/services/${id}`);

export const isServiceId = (value: string): value is ServiceId => (serviceIds as readonly string[]).includes(value);

/** Short link labels (footer, chips, article CTA). */
export const serviceNav: Record<ServiceId, Record<Lang, string>> = {
  "bathroom-belgrade": {
    ru: "Ремонт ванной в Белграде",
    en: "Bathroom renovation in Belgrade",
    sr: "Renoviranje kupatila u Beogradu",
  },
  "apartment-novi-sad": {
    ru: "Ремонт квартиры в Нови-Саде",
    en: "Apartment renovation in Novi Sad",
    sr: "Renoviranje stana u Novom Sadu",
  },
  "tiling-belgrade": {
    ru: "Укладка плитки в Белграде",
    en: "Tiling in Belgrade",
    sr: "Postavljanje pločica u Beogradu",
  },
  "painting-belgrade": {
    ru: "Покраска и шпаклёвка в Белграде",
    en: "Painting and plastering in Belgrade",
    sr: "Gletovanje i krečenje u Beogradu",
  },
  "electrical-belgrade": {
    ru: "Электрика в квартире в Белграде",
    en: "Electrical rewiring in Belgrade",
    sr: "Elektroinstalacije u Beogradu",
  },
  "kitchen-belgrade": {
    ru: "Ремонт кухни в Белграде",
    en: "Kitchen renovation in Belgrade",
    sr: "Renoviranje kuhinje u Beogradu",
  },
  "cosmetic-belgrade": {
    ru: "Косметический ремонт в Белграде",
    en: "Cosmetic renovation in Belgrade",
    sr: "Kozmetičko renoviranje u Beogradu",
  },
  "plumbing-belgrade": {
    ru: "Сантехника в квартире в Белграде",
    en: "Plumbing in Belgrade",
    sr: "Vodoinstalaterski radovi u Beogradu",
  },
  "drywall-belgrade": {
    ru: "Гипсокартон и потолки в Белграде",
    en: "Drywall and ceilings in Belgrade",
    sr: "Gipsani radovi i plafoni u Beogradu",
  },
  "plastering-screed-belgrade": {
    ru: "Штукатурка и стяжка в Белграде",
    en: "Plastering and screed in Belgrade",
    sr: "Malterisanje i košuljica u Beogradu",
  },
  "demolition-belgrade": {
    ru: "Демонтаж в Белграде",
    en: "Strip-out in Belgrade",
    sr: "Rušenje i demontaža u Beogradu",
  },
  "bathroom-novi-sad": {
    ru: "Ремонт ванной в Нови-Саде",
    en: "Bathroom renovation in Novi Sad",
    sr: "Renoviranje kupatila u Novom Sadu",
  },
};

/** Hub card: one-line summary and the main verified rate (already published on the site). */
export const serviceCard: Record<ServiceId, { summary: Record<Lang, string>; price: Record<Lang, string> }> = {
  "bathroom-belgrade": {
    summary: { ru: "Санузел целиком: гидроизоляция, плитка, сантехника.", en: "The whole bathroom: waterproofing, tile, plumbing.", sr: "Celo kupatilo: hidroizolacija, pločice, vodovod." },
    price: { ru: "180–280 €/м² мокрой зоны", en: "€180–280/m² of wet room", sr: "180–280 €/m² mokrog čvora" },
  },
  "apartment-novi-sad": {
    summary: { ru: "Полный ремонт квартиры под ключ в Нови-Саде.", en: "Full turnkey apartment renovation in Novi Sad.", sr: "Kompletno renoviranje stana ključ u ruke u Novom Sadu." },
    price: { ru: "250–400 €/м² пола", en: "€250–400/m² of floor", sr: "250–400 €/m² poda" },
  },
  "bathroom-novi-sad": {
    summary: { ru: "Санузел целиком в квартирах Нови-Сада.", en: "The whole bathroom in Novi Sad flats.", sr: "Celo kupatilo u stanovima Novog Sada." },
    price: { ru: "180–280 €/м² мокрой зоны", en: "€180–280/m² of wet room", sr: "180–280 €/m² mokrog čvora" },
  },
  "tiling-belgrade": {
    summary: { ru: "Крупный формат на пол и стены, подрезка, затирка.", en: "Large-format tile on floors and walls, cuts, grout.", sr: "Veliki format na pod i zidove, sečenje, fugovanje." },
    price: { ru: "25–40 €/м² плитки", en: "€25–40/m² of tile", sr: "25–40 €/m² pločica" },
  },
  "painting-belgrade": {
    summary: { ru: "Шпаклёвка, шлифовка и покраска стен и потолков.", en: "Skim coat, sanding and paint on walls and ceilings.", sr: "Gletovanje, brušenje i krečenje zidova i plafona." },
    price: { ru: "5–9 €/м² стены и потолка", en: "€5–9/m² of wall and ceiling", sr: "5–9 €/m² zida i plafona" },
  },
  "electrical-belgrade": {
    summary: { ru: "Новая разводка, щиток, розетки и свет по схеме.", en: "New wiring, board, sockets and lights to plan.", sr: "Nova instalacija, tabla, utičnice i rasveta po šemi." },
    price: { ru: "20–35 €/м²", en: "€20–35/m²", sr: "20–35 €/m²" },
  },
  "kitchen-belgrade": {
    summary: { ru: "Электрика, выводы, фартук и покраска без мебели.", en: "Electrics, outlets, splashback and paint, furniture excluded.", sr: "Elektrika, izvodi, keramička traka i krečenje, bez nameštaja." },
    price: { ru: "50–90 €/м² площади кухни", en: "€50–90/m² of kitchen", sr: "50–90 €/m² površine kuhinje" },
  },
  "cosmetic-belgrade": {
    summary: { ru: "Покраска и пол без переноса инженерии.", en: "Paint and floors, no services moved.", sr: "Krečenje i pod bez pomeranja instalacija." },
    price: { ru: "30–55 €/м² пола", en: "€30–55/m² of floor", sr: "30–55 €/m² poda" },
  },
  "plumbing-belgrade": {
    summary: { ru: "Замена труб, разводка воды и канализации, опрессовка.", en: "Pipe replacement, water and waste lines, pressure test.", sr: "Zamena cevi, voda i kanalizacija, proba pritiskom." },
    price: { ru: "85–130 €/м² мокрой зоны", en: "€85–130/m² of wet zone", sr: "85–130 €/m² mokre zone" },
  },
  "drywall-belgrade": {
    summary: { ru: "Перегородки, ниши, короба, гипсокартонные и натяжные потолки.", en: "Partitions, niches, boxing, plasterboard and stretch ceilings.", sr: "Pregrade, niše, kutije, gipsani i zategnuti plafoni." },
    price: { ru: "14–26 €/м² · потолки 12–22 €/м²", en: "€14–26/m² · ceilings €12–22/m²", sr: "14–26 €/m² · plafoni 12–22 €/m²" },
  },
  "plastering-screed-belgrade": {
    summary: { ru: "Выравнивание стен по маякам и стяжка пола.", en: "Walls levelled on guides and floor screed.", sr: "Ravnanje zidova po vodilicama i košuljica." },
    price: { ru: "5–12 €/м² · стяжка 8–14 €/м²", en: "€5–12/m² · screed €8–14/m²", sr: "5–12 €/m² · košuljica 8–14 €/m²" },
  },
  "demolition-belgrade": {
    summary: { ru: "Снос перегородок, старой плитки и стяжки, вывоз мусора.", en: "Removing partitions, old tile and screed, debris removal.", sr: "Rušenje pregrada, starih pločica i košuljice, odvoz šuta." },
    price: { ru: "10–18 €/м²", en: "€10–18/m²", sr: "10–18 €/m²" },
  },
};

export const servicesLabel: Record<Lang, string> = { ru: "Услуги", en: "Services", sr: "Usluge" };

export const allServicesLabel: Record<Lang, string> = { ru: "Все услуги", en: "All services", sr: "Sve usluge" };
