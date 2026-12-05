import type { Lang } from "@/data/site";
import type { LandingId } from "@/data/commercial-paths";

type Opt = { title: string; hint: string };

export type EstimateCopy = {
  kicker: string;
  title: string;
  lead: string;
  area: string;
  m2: string;
  scope: string;
  extras: string;
  extrasLead: string;
  qty: { m: string; m2: string; pcs: string };
  /** Per-m² rate unit, per option unit */
  rateUnit: { m: string; m2: string; pcs: string; area: string };
  opts: Record<string, Opt>;
  baseLine: string;
  resultLabel: string;
  perM2: string;
  breakdown: string;
  labourOnly: string;
  cta: string;
  disclaimerTitle: string;
  disclaimer: string[];
  examplesTitle: string;
  examplesLead: string;
  apply: string;
  nouns: Record<LandingId, string>;
  refreshWord: string;
  fullWord: string;
  quoteHead: string;
  quoteTotal: string;
  currency: string;
};

export const estimateCopy: Record<Lang, EstimateCopy> = {
  ru: {
    kicker: "Ориентир по стоимости",
    title: "Сколько может стоить работа",
    lead: "Укажите площадь и объём работ — получите вилку по труду в евро. Ставки за м² те же, что в калькуляторе на главной.",
    area: "Площадь помещения",
    m2: "м²",
    scope: "Объём работ",
    extras: "Что добавить сверху",
    extrasLead: "Отметьте то, что нужно в вашем помещении.",
    qty: { m: "м", m2: "м²", pcs: "шт." },
    rateUnit: { m: "€/м стены", m2: "€/м²", pcs: "€/шт.", area: "€/м²" },
    opts: {
      partitions: { title: "Новые перегородки из гипсокартона", hint: "Длина в метрах, высота 2,7 м." },
      ceilings: { title: "Потолки из гипсокартона", hint: "На всю площадь помещения." },
      wet: { title: "Зона с водой: трубы, слив, плитка", hint: "Площадь мокрой зоны." },
      "wet:cafe": { title: "Бар и санузел: трубы, слив, плитка", hint: "Площадь мокрой зоны, м²." },
      "wet:restaurant": { title: "Кухня и санузлы: трубы, слив, плитка", hint: "Площадь мокрых зон, м²." },
      "wet:office": { title: "Кухня для сотрудников и санузлы", hint: "Площадь мокрых зон, м²." },
      power: { title: "Дополнительные электролинии и точки", hint: "Отдельные линии под технику." },
      "power:cafe": { title: "Доп. линии: кофемашина и техника", hint: "Отдельная линия на каждый прибор." },
      "power:restaurant": { title: "Доп. линии под оборудование кухни", hint: "Отдельная линия на каждый прибор." },
      "power:office": { title: "Дополнительные розетки и линии", hint: "Под технику, принтеры, кухню." },
      data: { title: "Сетевые точки к рабочим местам", hint: "Прокладка кабеля до шкафа." },
      floor: { title: "Новое покрытие пола: плитка или ламинат", hint: "На всю площадь. Для «Под ключ» уже включено." },
    },
    baseLine: "Базовая ставка",
    resultLabel: "Работы, без материалов",
    perM2: "в среднем за м²",
    breakdown: "Из чего сложилось",
    labourOnly: "Только работа бригады. Материалы отдельно.",
    cta: "Зафиксировать замер с этим расчётом",
    disclaimerTitle: "Это ориентир, а не предложение",
    disclaimer: [
      "Считается только работа, без материалов, оборудования и мебели.",
      "Ставки за м² — те же, что в калькуляторе на главной. Электрика и сетевые точки — по рыночным ориентирам Белграда.",
      "Точную смету фиксируем после бесплатного замера: он учитывает состояние помещения, проект и требования арендодателя.",
    ],
    examplesTitle: "Примеры расчёта",
    examplesLead: "Посчитано по тем же ставкам. Нажмите, чтобы открыть пример в калькуляторе.",
    apply: "Открыть в калькуляторе",
    nouns: { hub: "Помещение", cafe: "Кофейня", restaurant: "Ресторан", office: "Офис", shop: "Магазин", salon: "Салон", clinic: "Кабинет" },
    refreshWord: "косметика",
    fullWord: "под ключ",
    quoteHead: "Ориентир с сайта (коммерческое помещение)",
    quoteTotal: "Итого, только работы",
    currency: "€",
  },
  en: {
    kicker: "Cost guide",
    title: "What the labour might cost",
    lead: "Set the area and the scope to get a labour range in euros. The per-m² rates are the same as in the calculator on the home page.",
    area: "Floor area",
    m2: "m²",
    scope: "Scope",
    extras: "Add on top",
    extrasLead: "Tick what your space needs.",
    qty: { m: "m", m2: "m²", pcs: "pcs" },
    rateUnit: { m: "€/m of wall", m2: "€/m²", pcs: "€ each", area: "€/m²" },
    opts: {
      partitions: { title: "New drywall partitions", hint: "Length in metres, 2.7 m high." },
      ceilings: { title: "Drywall ceilings", hint: "Across the whole floor area." },
      wet: { title: "Wet zone: pipes, drains, tile", hint: "Area of the wet zone." },
      "wet:cafe": { title: "Bar and toilet: pipes, drains, tile", hint: "Area of the wet zone, m²." },
      "wet:restaurant": { title: "Kitchen and toilets: pipes, drains, tile", hint: "Area of the wet zones, m²." },
      "wet:office": { title: "Staff kitchen and toilets", hint: "Area of the wet zones, m²." },
      power: { title: "Extra power lines and points", hint: "Dedicated lines for equipment." },
      "power:cafe": { title: "Extra lines: espresso machine and appliances", hint: "One dedicated line per appliance." },
      "power:restaurant": { title: "Extra lines for kitchen equipment", hint: "One dedicated line per appliance." },
      "power:office": { title: "Extra sockets and circuits", hint: "For equipment, printers, the kitchen." },
      data: { title: "Network points at the desks", hint: "Cable run to the cabinet." },
      floor: { title: "New floor covering: tile or laminate", hint: "Across the whole area. Already included in “Turnkey”." },
    },
    baseLine: "Base rate",
    resultLabel: "Labour, materials excluded",
    perM2: "on average per m²",
    breakdown: "How it adds up",
    labourOnly: "Crew labour only. Materials are separate.",
    cta: "Book a site visit with this estimate",
    disclaimerTitle: "A guide, not an offer",
    disclaimer: [
      "Labour only: materials, equipment and furniture are not counted.",
      "The per-m² rates are the same as in the home-page calculator. Electrical and network points follow Belgrade market guides.",
      "We fix the exact quote after a free site visit, which takes in the condition of the space, the design and the landlord’s rules.",
    ],
    examplesTitle: "Worked examples",
    examplesLead: "Calculated at the same rates. Tap one to open it in the calculator.",
    apply: "Open in the calculator",
    nouns: { hub: "Unit", cafe: "Coffee shop", restaurant: "Restaurant", office: "Office", shop: "Shop", salon: "Salon", clinic: "Clinic" },
    refreshWord: "refresh",
    fullWord: "turnkey",
    quoteHead: "Guide from the site (commercial premises)",
    quoteTotal: "Total, labour only",
    currency: "€",
  },
  sr: {
    kicker: "Orijentir cene",
    title: "Koliko može da košta rad",
    lead: "Unesite površinu i obim radova — dobijate raspon za rad u evrima. Cene po m² su iste kao u kalkulatoru na početnoj.",
    area: "Površina prostora",
    m2: "m²",
    scope: "Obim radova",
    extras: "Šta dodati",
    extrasLead: "Označite šta treba u vašem prostoru.",
    qty: { m: "m", m2: "m²", pcs: "kom." },
    rateUnit: { m: "€/m zida", m2: "€/m²", pcs: "€/kom.", area: "€/m²" },
    opts: {
      partitions: { title: "Nove pregrade od gips-kartona", hint: "Dužina u metrima, visina 2,7 m." },
      ceilings: { title: "Plafoni od gips-kartona", hint: "Na celu površinu prostora." },
      wet: { title: "Mokra zona: cevi, odvod, pločice", hint: "Površina mokre zone." },
      "wet:cafe": { title: "Šank i toalet: cevi, odvod, pločice", hint: "Površina mokre zone, m²." },
      "wet:restaurant": { title: "Kuhinja i toaleti: cevi, odvod, pločice", hint: "Površina mokrih zona, m²." },
      "wet:office": { title: "Čajna kuhinja i toaleti", hint: "Površina mokrih zona, m²." },
      power: { title: "Dodatni električni vodovi i tačke", hint: "Posebni vodovi za opremu." },
      "power:cafe": { title: "Dodatni vodovi: aparat za kafu i oprema", hint: "Poseban vod za svaki aparat." },
      "power:restaurant": { title: "Dodatni vodovi za opremu kuhinje", hint: "Poseban vod za svaki aparat." },
      "power:office": { title: "Dodatne utičnice i vodovi", hint: "Za opremu, štampače, kuhinju." },
      data: { title: "Mrežne tačke do radnih mesta", hint: "Provlačenje kabla do ormana." },
      floor: { title: "Nova podna obloga: pločice ili laminat", hint: "Na celu površinu. U „Ključ u ruke“ je već uključeno." },
    },
    baseLine: "Osnovna cena",
    resultLabel: "Radovi, bez materijala",
    perM2: "u proseku po m²",
    breakdown: "Od čega se sastoji",
    labourOnly: "Samo rad ekipe. Materijal odvojeno.",
    cta: "Zakaži merenje sa ovim proračunom",
    disclaimerTitle: "Orijentir, a ne ponuda",
    disclaimer: [
      "Računa se samo rad: materijal, oprema i nameštaj nisu uračunati.",
      "Cene po m² su iste kao u kalkulatoru na početnoj. Električne i mrežne tačke prate tržišne orijentire u Beogradu.",
      "Tačan predračun fiksiramo posle besplatnog merenja, uz stanje prostora, projekat i uslove zakupodavca.",
    ],
    examplesTitle: "Primeri proračuna",
    examplesLead: "Izračunato po istim cenama. Dodirnite primer da ga otvorite u kalkulatoru.",
    apply: "Otvori u kalkulatoru",
    nouns: { hub: "Prostor", cafe: "Kafić", restaurant: "Restoran", office: "Kancelarija", shop: "Prodavnica", salon: "Salon", clinic: "Ordinacija" },
    refreshWord: "osvežavanje",
    fullWord: "ključ u ruke",
    quoteHead: "Orijentir sa sajta (poslovni prostor)",
    quoteTotal: "Ukupno, samo rad",
    currency: "€",
  },
};
