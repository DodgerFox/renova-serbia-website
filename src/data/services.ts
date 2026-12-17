import type { Lang } from "@/data/site";
import type { ServiceId } from "@/data/service-paths";

type Pair = readonly [string, string];

/**
 * Service landings. Every figure here is already published on the site: the home rates
 * (src/data/site.ts jobKinds), the bathroom price/timeline guides and the Novi Sad guide in
 * src/data/articles.ts. No new prices, cases or reviews: keep it that way when editing.
 */
export type ServiceCopy = {
  meta: string;
  description: string;
  kicker: string;
  h1: string;
  lead: string;
  points: readonly string[];
  image: string;
  imageAlt: string;
  priceTitle: string;
  priceLead: string;
  price: readonly Pair[];
  priceNote: string;
  scopeTitle: string;
  scopeLead: string;
  scope: readonly string[];
  casesTitle: string;
  cases: readonly Pair[];
  stepsTitle: string;
  stepsLead: string;
  steps: readonly Pair[];
  faq: readonly Pair[];
  formTitle: string;
  formLead: string;
  notePh: string;
  serviceName: string;
  serviceType: string;
  /** Journal articles about the same job. */
  articles: readonly string[];
};

export type ServiceUi = {
  home: string;
  ctaPrimary: string;
  ctaSecondary: string;
  ctaCalc: string;
  calcTitle: string;
  calcLead: string;
  calcButton: string;
  ratesLink: string;
  trustTitle: string;
  trust: readonly Pair[];
  faqTitle: string;
  articlesTitle: string;
  read: string;
  otherTitle: string;
  commercial: string;
  mobileContact: string;
  mobileRequest: string;
  footer: string;
};

export const serviceUi: Record<Lang, ServiceUi> = {
  ru: {
    home: "Главная",
    ctaPrimary: "Бесплатный замер",
    ctaSecondary: "Позвонить или написать",
    ctaCalc: "Рассчитать на калькуляторе",
    calcTitle: "Прикиньте бюджет за минуту",
    calcLead: "Выберите вид работ и площадь в калькуляторе на главной: он считает по тем же ставкам за м². Сумму можно сразу закрепить и отправить вместе с заявкой на замер.",
    calcButton: "Открыть калькулятор",
    ratesLink: "Все ставки по видам работ",
    trustTitle: "Как мы работаем",
    trust: [
      ["Замер бесплатно", "Приезжаем в Белград или Нови-Сад, смотрим объект и фиксируем задачу."],
      ["Смета по видам работ", "Работа считается за м², материалы отдельно. Точный итог фиксируем после замера."],
      ["Оплата по этапам", "За каждый этап 50% до старта и 50% после приёмки."],
      ["Фотоотчёт по этапам", "Скрытые работы снимаем до того, как закрываем стены и пол."],
      ["Материалы — как удобнее", "Можем закупить по смете или работать с тем, что уже купили вы."],
      ["Гарантия на работы", "Срок фиксируем в договоре вместе с перечнем работ."],
    ],
    faqTitle: "Частые вопросы",
    articlesTitle: "Подробнее в разборах",
    read: "Читать",
    otherTitle: "Другие услуги",
    commercial: "Ремонт коммерческих помещений",
    mobileContact: "Связь",
    mobileRequest: "Замер",
    footer: "Ремонт квартир и коммерческих помещений · Белград и Нови-Сад",
  },
  en: {
    home: "Home",
    ctaPrimary: "Book a free site visit",
    ctaSecondary: "Call or message",
    ctaCalc: "Use the calculator",
    calcTitle: "Get a budget in a minute",
    calcLead: "Pick the type of work and the area in the calculator on the home page: it uses the same per-m² rates. You can lock the figure and send it with your site-visit request.",
    calcButton: "Open the calculator",
    ratesLink: "All rates by trade",
    trustTitle: "How we work",
    trust: [
      ["Free site visit", "We come to Belgrade or Novi Sad, look at the job and note the brief."],
      ["A quote by trade", "Labour is priced per m², materials separate. The final figure is fixed after the measure."],
      ["Paid by stage", "Each stage is 50% before it starts and 50% after acceptance."],
      ["Photo updates by stage", "Hidden work is photographed before walls and floors are closed."],
      ["Materials your way", "We can buy to the quote, or use what you already have."],
      ["Warranty on the work", "The term sits in the contract with the scope."],
    ],
    faqTitle: "Common questions",
    articlesTitle: "More in our guides",
    read: "Read",
    otherTitle: "Other services",
    commercial: "Commercial fit-outs",
    mobileContact: "Contact",
    mobileRequest: "Site visit",
    footer: "Apartment and commercial renovation · Belgrade and Novi Sad",
  },
  sr: {
    home: "Početna",
    ctaPrimary: "Besplatno merenje",
    ctaSecondary: "Pozovite ili pišite",
    ctaCalc: "Izračunajte u kalkulatoru",
    calcTitle: "Procenite budžet za minut",
    calcLead: "Izaberite vrstu radova i površinu u kalkulatoru na početnoj: računa po istim cenama po m². Iznos možete odmah sačuvati i poslati uz zahtev za merenje.",
    calcButton: "Otvori kalkulator",
    ratesLink: "Sve cene po vrstama radova",
    trustTitle: "Kako radimo",
    trust: [
      ["Besplatno merenje", "Dolazimo u Beograd ili Novi Sad, pregledamo objekat i beležimo zadatak."],
      ["Predračun po vrstama radova", "Rad se računa po m², materijal posebno. Tačan iznos utvrđujemo posle merenja."],
      ["Plaćanje po fazama", "Za svaku fazu 50% pre početka i 50% posle prijema."],
      ["Foto-izveštaj po fazama", "Skrivene radove fotografišemo pre nego što zatvorimo zidove i pod."],
      ["Materijal kako vam odgovara", "Možemo nabaviti po predračunu ili raditi sa vašim materijalom."],
      ["Garancija na rad", "Rok stoji u ugovoru uz spisak radova."],
    ],
    faqTitle: "Česta pitanja",
    articlesTitle: "Više u našim tekstovima",
    read: "Čitaj",
    otherTitle: "Druge usluge",
    commercial: "Renoviranje lokala",
    mobileContact: "Kontakt",
    mobileRequest: "Merenje",
    footer: "Renoviranje stanova i lokala · Beograd i Novi Sad",
  },
};

export const services: Record<ServiceId, Record<Lang, ServiceCopy>> = {
  "bathroom-belgrade": {
    ru: {
      meta: "Ремонт ванной в Белграде под ключ: цена, сроки",
      description: "Ремонт ванной в Белграде под ключ: 180–280 €/м² мокрой зоны, только работа. Гидроизоляция, плитка, сантехника, бесплатный замер, оплата по этапам.",
      kicker: "Санузел · Белград",
      h1: "Ремонт ванной в Белграде под ключ",
      lead: "Демонтаж, новая разводка воды и канализации, гидроизоляция, плитка и подключение приборов. Работа — 180–280 €/м² мокрой зоны, точная сумма после бесплатного замера.",
      points: [
        "180–280 €/м² мокрой зоны, только работа",
        "Оплата по этапам: 50% до старта, 50% после приёмки",
        "Фотоотчёт скрытых работ до закрытия стен",
        "Гарантия на работы в договоре",
      ],
      image: "/photos/bath-light.webp",
      imageAlt: "Светлая ванная комната с тумбой и плиткой на полу",
      priceTitle: "Сколько стоит ремонт ванной",
      priceLead: "Санузел целиком считается пакетом: 180–280 €/м² площади самой ванной по полу, а не площади плитки на стенах. Простая арифметика по этой вилке:",
      price: [
        ["Ванная или совмещённый санузел 4 м²", "≈ 720–1 120 €"],
        ["Ванная 5 м²", "≈ 900–1 400 €"],
        ["Ванная 6 м²", "≈ 1 080–1 680 €"],
        ["Гостевой туалет 1,5–2 м²", "≈ 270–560 €"],
      ],
      priceNote: "Это работа без материалов. Маленький санузел обычно ближе к верхней границе: узлов в нём почти столько же, сколько в большой ванной. Точную цифру фиксируем после замера, а не по фото в переписке.",
      scopeTitle: "Что входит в ремонт",
      scopeLead: "Пакет санузла — это работа от демонтажа до подключения приборов. Материалы и приборы покупаются отдельно.",
      scope: [
        "Демонтаж плитки, старой стяжки и приборов, вынос мусора",
        "Скрытая разводка воды и канализации в пределах санузла",
        "Выводы под смеситель, инсталляцию и стиральную машину",
        "Стяжка с уклоном и выравнивание стен",
        "Гидроизоляция: лента в углах, манжеты на трубах, проба водой",
        "Плитка на пол и стены",
        "Короб под инсталляцию из гипсокартона",
        "Затирка, силикон и подключение приборов",
      ],
      casesTitle: "Когда цена ближе к нижней или верхней границе",
      cases: [
        ["Ближе к 180 €/м²", "Ровные стены, обычный поддон или ванна, плитка среднего формата без сложной раскладки, сантехника на прежних местах."],
        ["Ближе к 280 €/м²", "Перенос мокрых точек, крупный формат с запилами, ниши и короба, душ без поддона, маленькая площадь с полным набором узлов."],
      ],
      stepsTitle: "Сколько длится ремонт ванной",
      stepsLead: "Обычно несколько недель, а не дней: каждый слой должен высохнуть. Ориентиры для типичной ванной при полной замене отделки, если материал уже на объекте:",
      steps: [
        ["Демонтаж", "1–3 дня с выносом мусора."],
        ["Черновая сантехника", "2–5 дней: вода, канализация, выводы."],
        ["Стяжка и стены", "1–3 дня работы плюс сушка."],
        ["Гидроизоляция", "2–4 дня со слоями и пробой водой."],
        ["Плитка", "Обычно одна-две недели."],
        ["Приборы", "2–4 дня: затирка, силикон, подключение."],
      ],
      faq: [
        ["Сколько стоит ремонт ванной 5 м² в Белграде?", "При ставке 180–280 €/м² мокрой зоны — примерно 900–1 400 € за работу. Материалы и приборы считаются отдельно, точная сумма — после замера."],
        ["Входят ли материалы в цену?", "Нет, ставка — только работа. Материалы можем закупить по смете или работать с тем, что уже купили вы."],
        ["Сколько длится ремонт ванной?", "Обычно несколько недель: демонтаж, черновая сантехника, стяжка, гидроизоляция, плитка и приборы идут по очереди, и каждому слою нужно высохнуть."],
        ["Как проходит оплата?", "Смета делится на этапы. За каждый этап — 50% до начала работ и 50% после его приёмки."],
        ["Делаете ванные в Нови-Саде?", "Да, основная география — Белград и Нови-Сад. Трудовые ставки в двух городах близки."],
      ],
      formTitle: "Замер ванной в Белграде",
      formLead: "Оставьте контакт и пару слов о ванной: площадь, что меняем, есть ли уже плитка. Перезвоним и договоримся о бесплатном замере.",
      notePh: "Например: ванная 4 м², полная замена плитки, душ вместо ванны",
      serviceName: "Ремонт ванной в Белграде",
      serviceType: "Ремонт ванной комнаты и санузла",
      articles: ["cena-remonta-vannoj-beograd", "srok-remonta-vannoj", "cena-gidroizolyacii-vannoj"],
    },
    en: {
      meta: "Bathroom renovation in Belgrade: prices, timeline",
      description: "Bathroom renovation in Belgrade: €180–280 per m² of wet room, labour only. Waterproofing, tile, plumbing, a free site visit and payment by stage.",
      kicker: "Bathroom · Belgrade",
      h1: "Bathroom renovation in Belgrade",
      lead: "Strip-out, new water and waste lines, waterproofing, tile and fixture connection. Labour is €180–280 per m² of the wet room; the exact figure comes after a free site visit.",
      points: [
        "€180–280 per m² of wet room, labour only",
        "Paid by stage: 50% before, 50% after acceptance",
        "Hidden work photographed before walls are closed",
        "Warranty on the work in the contract",
      ],
      image: "/photos/bath-light.webp",
      imageAlt: "A light bathroom with a vanity and a tiled floor",
      priceTitle: "What a bathroom renovation costs",
      priceLead: "The whole bathroom is priced as a package: €180–280 per m² of the room's floor, not the area of wall tile. Simple maths on that range:",
      price: [
        ["Bathroom or combined WC, 4 m²", "≈ €720–1,120"],
        ["Bathroom, 5 m²", "≈ €900–1,400"],
        ["Bathroom, 6 m²", "≈ €1,080–1,680"],
        ["Guest WC, 1.5–2 m²", "≈ €270–560"],
      ],
      priceNote: "This is labour without materials. A small bathroom usually sits near the top of the range: it has almost as many fittings as a large one. The exact figure is fixed after the measure, not from photos in a chat.",
      scopeTitle: "What the job includes",
      scopeLead: "The bathroom package is the work from strip-out to connected fixtures. Materials and fixtures are bought separately.",
      scope: [
        "Strip-out of tile, old screed and fixtures, debris removal",
        "Concealed water and waste lines within the bathroom",
        "Outlets for the mixer, the WC frame and the washing machine",
        "Sloped screed and wall levelling",
        "Waterproofing: corner tape, pipe collars, a water test",
        "Floor and wall tile",
        "A plasterboard box for the WC frame",
        "Grout, silicone and fixture connection",
      ],
      casesTitle: "When the price sits low or high in the range",
      cases: [
        ["Closer to €180/m²", "Straight walls, a standard tray or bath, mid-size tile without a complex layout, plumbing points where they were."],
        ["Closer to €280/m²", "Moving wet points, large-format tile with mitred cuts, niches and boxing, a walk-in shower, a small room with a full set of fittings."],
      ],
      stepsTitle: "How long a bathroom renovation takes",
      stepsLead: "Usually weeks, not days: each layer has to dry. Guide times for a typical bathroom with a full refit, with materials already on site:",
      steps: [
        ["Strip-out", "1–3 days including debris."],
        ["First-fix plumbing", "2–5 days: water, waste, outlets."],
        ["Screed and walls", "1–3 days of work plus drying."],
        ["Waterproofing", "2–4 days with layers and a water test."],
        ["Tile", "Usually one to two weeks."],
        ["Fixtures", "2–4 days: grout, silicone, connection."],
      ],
      faq: [
        ["How much is a 5 m² bathroom renovation in Belgrade?", "At €180–280 per m² of wet room, about €900–1,400 of labour. Materials and fixtures are separate; the exact figure comes after the measure."],
        ["Are materials included in the price?", "No, the rate is labour only. We can buy to the quote, or use what you already have."],
        ["How long does a bathroom renovation take?", "Usually several weeks: strip-out, first-fix plumbing, screed, waterproofing, tile and fixtures go in order, and each layer needs to dry."],
        ["How does payment work?", "The quote is split into stages. Each stage is 50% before it starts and 50% after it is accepted."],
        ["Do you renovate bathrooms in Novi Sad?", "Yes, Belgrade and Novi Sad are our core area. Labour rates in the two cities are close."],
      ],
      formTitle: "Bathroom site visit in Belgrade",
      formLead: "Leave a contact and a few words about the bathroom: size, what changes, whether you already have tile. We will call back and arrange a free site visit.",
      notePh: "E.g. 4 m² bathroom, all tile replaced, shower instead of a bath",
      serviceName: "Bathroom renovation in Belgrade",
      serviceType: "Bathroom renovation",
      articles: ["cena-remonta-vannoj-beograd", "srok-remonta-vannoj", "cena-gidroizolyacii-vannoj"],
    },
    sr: {
      meta: "Renoviranje kupatila Beograd: cena i rokovi",
      description: "Renoviranje kupatila u Beogradu: 180–280 €/m² mokrog čvora, samo rad. Hidroizolacija, pločice, vodovod i sanitarije, besplatno merenje, plaćanje po fazama.",
      kicker: "Kupatilo · Beograd",
      h1: "Renoviranje kupatila u Beogradu",
      lead: "Rušenje, nove cevi za vodu i kanalizaciju, hidroizolacija, pločice i povezivanje sanitarija. Rad je 180–280 €/m² mokrog čvora, tačan iznos posle besplatnog merenja.",
      points: [
        "180–280 €/m² mokrog čvora, samo rad",
        "Plaćanje po fazama: 50% pre, 50% posle prijema",
        "Foto-izveštaj skrivenih radova pre zatvaranja zidova",
        "Garancija na rad u ugovoru",
      ],
      image: "/photos/bath-light.webp",
      imageAlt: "Svetlo kupatilo sa ormarićem i pločicama na podu",
      priceTitle: "Koliko košta renoviranje kupatila",
      priceLead: "Celo kupatilo se računa kao paket: 180–280 €/m² površine poda kupatila, ne površine pločica na zidovima. Prosta računica po tom rasponu:",
      price: [
        ["Kupatilo ili kombinovani toalet 4 m²", "≈ 720–1.120 €"],
        ["Kupatilo 5 m²", "≈ 900–1.400 €"],
        ["Kupatilo 6 m²", "≈ 1.080–1.680 €"],
        ["Gostinski toalet 1,5–2 m²", "≈ 270–560 €"],
      ],
      priceNote: "Ovo je rad bez materijala. Malo kupatilo je obično bliže gornjoj granici: ima skoro isto čvorova kao veliko. Tačan iznos utvrđujemo posle merenja, ne po fotografijama u poruci.",
      scopeTitle: "Šta ulazi u radove",
      scopeLead: "Paket kupatila je rad od rušenja do povezanih sanitarija. Materijal i sanitarije se kupuju posebno.",
      scope: [
        "Rušenje pločica, stare košuljice i sanitarija, iznošenje šuta",
        "Skrivene cevi za vodu i kanalizaciju u okviru kupatila",
        "Izvodi za bateriju, ugradni WC i mašinu za veš",
        "Košuljica sa padom i ravnanje zidova",
        "Hidroizolacija: traka u uglovima, manžetne na cevima, proba vodom",
        "Pločice na podu i zidovima",
        "Gips-karton obloga za ugradni WC",
        "Fugovanje, silikon i povezivanje sanitarija",
      ],
      casesTitle: "Kada je cena bliže donjoj ili gornjoj granici",
      cases: [
        ["Bliže 180 €/m²", "Ravni zidovi, obična tuš-kada ili kada, pločice srednjeg formata bez složenog rasporeda, vodovod na starim mestima."],
        ["Bliže 280 €/m²", "Pomeranje mokrih tačaka, veliki format sa sečenjem pod uglom, niše i obloge, tuš bez kade, mala površina sa punim brojem čvorova."],
      ],
      stepsTitle: "Koliko traje renoviranje kupatila",
      stepsLead: "Obično nedeljama, ne danima: svaki sloj mora da se osuši. Orijentiri za tipično kupatilo uz potpunu zamenu, kada je materijal već na objektu:",
      steps: [
        ["Rušenje", "1–3 dana sa iznošenjem šuta."],
        ["Grube instalacije", "2–5 dana: voda, kanalizacija, izvodi."],
        ["Košuljica i zidovi", "1–3 dana rada plus sušenje."],
        ["Hidroizolacija", "2–4 dana sa slojevima i probom vodom."],
        ["Pločice", "Obično jedna do dve nedelje."],
        ["Sanitarije", "2–4 dana: fugovanje, silikon, povezivanje."],
      ],
      faq: [
        ["Koliko košta renoviranje kupatila od 5 m² u Beogradu?", "Po ceni od 180–280 €/m² mokrog čvora, oko 900–1.400 € za rad. Materijal i sanitarije su posebno, tačan iznos posle merenja."],
        ["Da li je materijal uračunat u cenu?", "Ne, cena je samo rad. Možemo nabaviti po predračunu ili raditi sa vašim materijalom."],
        ["Koliko traje renoviranje kupatila?", "Obično nekoliko nedelja: rušenje, grube instalacije, košuljica, hidroizolacija, pločice i sanitarije idu redom i svaki sloj mora da se osuši."],
        ["Kako ide plaćanje?", "Predračun se deli na faze. Za svaku fazu 50% pre početka i 50% posle prijema te faze."],
        ["Da li renovirate kupatila u Novom Sadu?", "Da, osnova su Beograd i Novi Sad. Cene rada u ova dva grada su bliske."],
      ],
      formTitle: "Merenje kupatila u Beogradu",
      formLead: "Ostavite kontakt i par reči o kupatilu: površina, šta menjamo, da li već imate pločice. Javićemo se i dogovoriti besplatno merenje.",
      notePh: "Npr. kupatilo 4 m², zamena svih pločica, tuš umesto kade",
      serviceName: "Renoviranje kupatila u Beogradu",
      serviceType: "Renoviranje kupatila",
      articles: ["cena-remonta-vannoj-beograd", "srok-remonta-vannoj", "cena-gidroizolyacii-vannoj"],
    },
  },
  "apartment-novi-sad": {
    ru: {
      meta: "Ремонт квартиры в Нови-Саде под ключ: цены",
      description: "Ремонт квартиры в Нови-Саде под ключ: 250–400 €/м², только работа. Новостройки и старые дома, электрика, санузел, бесплатный замер, оплата по этапам.",
      kicker: "Квартиры · Нови-Сад",
      h1: "Ремонт квартиры в Нови-Саде под ключ",
      lead: "Демонтаж, электрика, сантехника, выравнивание, ванная и чистовая отделка — в новостройках и старых домах Нови-Сада. Под ключ — 250–400 €/м² пола, только работа.",
      points: [
        "Под ключ 250–400 €/м² пола, только работа",
        "Бесплатный замер в Нови-Саде",
        "Оплата по этапам: 50% до старта, 50% после приёмки",
        "Фотоотчёт скрытых работ и гарантия в договоре",
      ],
      image: "/photos/living-beige.webp",
      imageAlt: "Светлая гостиная в бежевых тонах с большим окном",
      priceTitle: "Сколько стоит ремонт квартиры",
      priceLead: "Ставки в Нови-Саде те же, что и в Белграде: работа считается за м², материалы отдельно. Ориентиры по видам работ:",
      price: [
        ["Косметика без переноса инженерии", "30–55 €/м²"],
        ["Кухня без мебели", "50–90 €/м²"],
        ["Санузел с гидроизоляцией и плиткой", "180–280 €/м²"],
        ["Квартира под ключ", "250–400 €/м²"],
        ["Квартира 50 м² под ключ", "≈ 12 500–20 000 €"],
        ["Квартира 60 м² под ключ", "≈ 15 000–24 000 €"],
      ],
      priceNote: "Это работа без материалов: материалы среднего уровня легко добавляют сумму, сопоставимую с работой. Нижняя граница — ровные стены и инженерия на месте, верхняя — кривая геометрия и перенос мокрых точек. Точная цифра — после замера.",
      scopeTitle: "Что входит в ремонт под ключ",
      scopeLead: "Полный цикл от демонтажа до чистовой. Можно взять и отдельные работы: санузел, кухню, электрику, покраску или плитку.",
      scope: [
        "Демонтаж старой отделки и вынос мусора",
        "Электрика по всей квартире",
        "Сантехника и мокрые зоны",
        "Штукатурка, шпаклёвка и покраска",
        "Стяжка и полы",
        "Гипсокартон и потолки",
        "Плитка в ванной и на кухне",
        "Чистовая отделка и подключение приборов",
      ],
      casesTitle: "Новостройка или старый дом",
      cases: [
        ["Новостройки: Адице, Грбавица, Телеп", "Много квартир под чистовую: тяжёлого демонтажа нет. Но до начала стоит проверить геометрию стен и стяжки, выводы и щиток — розеток и линий у застройщика часто не хватает."],
        ["Старые дома: Лиман, Ново-Населье, центр", "Старая электрика и трубы, неровные стены, слабая вентиляция в санузле. Такой ремонт обычно идёт по верхней половине вилки, а в бюджете нужен резерв на скрытые работы."],
      ],
      stepsTitle: "Как идёт ремонт и сколько длится",
      stepsLead: "Косметика квартиры 50–70 м² — обычно две-четыре недели чистой работы, полный цикл под ключ — чаще два-четыре месяца. График — по этапам, а не одна дата:",
      steps: [
        ["Замер", "Приезжаем, снимаем размеры и фиксируем задачу."],
        ["Смета и договор", "Работы по строкам, этапы и сроки на бумаге."],
        ["Черновые работы", "Демонтаж, электрика, сантехника, выравнивание."],
        ["Чистовая", "Плитка, покраска, полы, двери, приборы."],
        ["Сдача", "Совместный осмотр, устранение замечаний, гарантия."],
      ],
      faq: [
        ["Сколько стоит ремонт квартиры 50 м² под ключ в Нови-Саде?", "При ставке 250–400 €/м² — примерно 12 500–20 000 € за работу. Материалы считаются отдельно, точная сумма — после замера."],
        ["Ремонт в Нови-Саде дешевле, чем в Белграде?", "Трудовые ставки в двух городах близки. Разницу в смете обычно дают состояние дома, объём демонтажа и выбранные материалы, а не город."],
        ["Сколько длится ремонт квартиры?", "Косметика квартиры 50–70 м² — обычно две-четыре недели, полный ремонт под ключ — чаще два-четыре месяца."],
        ["Можно заказать только санузел или одну комнату?", "Да. Берём и точечные работы: санузел, кухня, электрика, покраска, плитка."],
        ["Как проходит оплата?", "Смета делится на этапы. За каждый этап — 50% до начала работ и 50% после его приёмки."],
      ],
      formTitle: "Замер квартиры в Нови-Саде",
      formLead: "Оставьте контакт и пару слов о квартире: район, площадь, новостройка или старый дом. Перезвоним и договоримся о бесплатном замере.",
      notePh: "Например: 55 м² на Лимане, полный ремонт, меняем электрику",
      serviceName: "Ремонт квартиры в Нови-Саде",
      serviceType: "Ремонт квартиры под ключ",
      articles: ["remont-kvartiry-novi-sad", "cena-remonta-kvartiry-50-60-m2", "priemka-kvartiry-v-novostrojke"],
    },
    en: {
      meta: "Apartment renovation in Novi Sad: turnkey prices",
      description: "Apartment renovation in Novi Sad: turnkey €250–400 per m², labour only. New builds and older flats, electrics, bathrooms, free site visit, staged pay.",
      kicker: "Apartments · Novi Sad",
      h1: "Apartment renovation in Novi Sad",
      lead: "Strip-out, electrics, plumbing, levelling, the bathroom and the finish, in new builds and older buildings across Novi Sad. Turnkey is €250–400 per m² of floor, labour only.",
      points: [
        "Turnkey €250–400 per m² of floor, labour only",
        "Free site visit in Novi Sad",
        "Paid by stage: 50% before, 50% after acceptance",
        "Hidden work photographed, warranty in the contract",
      ],
      image: "/photos/living-beige.webp",
      imageAlt: "A light beige living room with a large window",
      priceTitle: "What an apartment renovation costs",
      priceLead: "Rates in Novi Sad are the same as in Belgrade: labour is priced per m², materials separate. Guide rates by type of work:",
      price: [
        ["Refresh, no services moved", "€30–55/m²"],
        ["Kitchen, furniture excluded", "€50–90/m²"],
        ["Bathroom with waterproofing and tile", "€180–280/m²"],
        ["Turnkey apartment", "€250–400/m²"],
        ["50 m² apartment, turnkey", "≈ €12,500–20,000"],
        ["60 m² apartment, turnkey", "≈ €15,000–24,000"],
      ],
      priceNote: "This is labour without materials: mid-range materials easily add a sum comparable to the labour. The low end means straight walls and services left in place; the high end, crooked geometry and moved wet points. The exact figure comes after the measure.",
      scopeTitle: "What a turnkey renovation includes",
      scopeLead: "The full cycle from strip-out to finish. Single jobs are fine too: a bathroom, a kitchen, electrics, paint or tile.",
      scope: [
        "Strip-out of old finishes and debris removal",
        "Electrics through the whole flat",
        "Plumbing and wet rooms",
        "Plaster, skim coat and paint",
        "Screed and floors",
        "Plasterboard and ceilings",
        "Tile in the bathroom and kitchen",
        "Finishing and fixture connection",
      ],
      casesTitle: "New build or older building",
      cases: [
        ["New builds: Adice, Grbavica, Telep", "Many flats are handed over without a finish, so there is no heavy strip-out. Before work starts, still check wall and screed geometry, outlets and the panel — developers often fit too few sockets and circuits."],
        ["Older buildings: Liman, Novo Naselje, the centre", "Old wiring and pipes, uneven walls, weak bathroom ventilation. These jobs usually sit in the upper half of the range, and the budget needs a reserve for hidden work."],
      ],
      stepsTitle: "How the job runs and how long it takes",
      stepsLead: "A refresh of a 50–70 m² flat is usually two to four weeks of work; a full turnkey cycle is more often two to four months. The schedule goes by stage, not one date:",
      steps: [
        ["Measure", "We come, measure and note the brief."],
        ["Quote and contract", "Work by line, stages and timing on paper."],
        ["First fix", "Strip-out, electrics, plumbing, levelling."],
        ["Finish", "Tile, paint, floors, doors, fixtures."],
        ["Handover", "Walkthrough together, snagging, warranty."],
      ],
      faq: [
        ["How much is a 50 m² turnkey renovation in Novi Sad?", "At €250–400 per m², about €12,500–20,000 of labour. Materials are separate; the exact figure comes after the measure."],
        ["Is renovation cheaper in Novi Sad than in Belgrade?", "Labour rates in the two cities are close. The difference in a quote usually comes from the state of the building, the amount of strip-out and the chosen materials, not the city."],
        ["How long does an apartment renovation take?", "A refresh of a 50–70 m² flat usually takes two to four weeks; a full turnkey renovation more often two to four months."],
        ["Can I book just a bathroom or one room?", "Yes. Bathroom, kitchen, electrics, paint or tile on their own are fine."],
        ["How does payment work?", "The quote is split into stages. Each stage is 50% before it starts and 50% after it is accepted."],
      ],
      formTitle: "Site visit in Novi Sad",
      formLead: "Leave a contact and a few words about the flat: area of town, size, new build or older building. We will call back and arrange a free site visit.",
      notePh: "E.g. 55 m² in Liman, full renovation, new electrics",
      serviceName: "Apartment renovation in Novi Sad",
      serviceType: "Turnkey apartment renovation",
      articles: ["remont-kvartiry-novi-sad", "cena-remonta-kvartiry-50-60-m2", "priemka-kvartiry-v-novostrojke"],
    },
    sr: {
      meta: "Renoviranje stana Novi Sad: ključ u ruke",
      description: "Renoviranje stana u Novom Sadu ključ u ruke: 250–400 €/m², samo rad. Novogradnja i stare zgrade, elektrika, kupatilo, besplatno merenje, plaćanje po fazama.",
      kicker: "Stanovi · Novi Sad",
      h1: "Renoviranje stana u Novom Sadu",
      lead: "Rušenje, elektrika, vodovod, ravnanje, kupatilo i završni radovi — u novogradnji i starijim zgradama Novog Sada. Ključ u ruke je 250–400 €/m² poda, samo rad.",
      points: [
        "Ključ u ruke 250–400 €/m² poda, samo rad",
        "Besplatno merenje u Novom Sadu",
        "Plaćanje po fazama: 50% pre, 50% posle prijema",
        "Foto-izveštaj skrivenih radova i garancija u ugovoru",
      ],
      image: "/photos/living-beige.webp",
      imageAlt: "Svetla dnevna soba u bež tonovima sa velikim prozorom",
      priceTitle: "Koliko košta renoviranje stana",
      priceLead: "Cene u Novom Sadu su iste kao u Beogradu: rad se računa po m², materijal posebno. Orijentiri po vrstama radova:",
      price: [
        ["Osveženje bez pomeranja instalacija", "30–55 €/m²"],
        ["Kuhinja bez nameštaja", "50–90 €/m²"],
        ["Kupatilo sa hidroizolacijom i pločicama", "180–280 €/m²"],
        ["Stan ključ u ruke", "250–400 €/m²"],
        ["Stan 50 m² ključ u ruke", "≈ 12.500–20.000 €"],
        ["Stan 60 m² ključ u ruke", "≈ 15.000–24.000 €"],
      ],
      priceNote: "Ovo je rad bez materijala: materijal srednjeg nivoa lako dodaje iznos uporediv sa radom. Donja granica su ravni zidovi i instalacije na mestu, gornja — kriva geometrija i pomeranje mokrih tačaka. Tačan iznos posle merenja.",
      scopeTitle: "Šta ulazi u renoviranje ključ u ruke",
      scopeLead: "Ceo ciklus od rušenja do završnih radova. Uzimamo i pojedinačne radove: kupatilo, kuhinju, elektriku, krečenje ili pločice.",
      scope: [
        "Rušenje stare obrade i iznošenje šuta",
        "Elektrika u celom stanu",
        "Vodovod i mokri čvorovi",
        "Malterisanje, gletovanje i krečenje",
        "Košuljica i podovi",
        "Gips-karton i plafoni",
        "Pločice u kupatilu i kuhinji",
        "Završni radovi i povezivanje uređaja",
      ],
      casesTitle: "Novogradnja ili starija zgrada",
      cases: [
        ["Novogradnja: Adice, Grbavica, Telep", "Mnogo stanova se predaje bez završne obrade, pa nema teškog rušenja. Pre početka ipak treba proveriti geometriju zidova i košuljice, izvode i tablu — investitori često postave premalo utičnica i strujnih krugova."],
        ["Starije zgrade: Liman, Novo Naselje, centar", "Stara elektrika i cevi, neravni zidovi, slaba ventilacija u kupatilu. Takvi radovi su obično u gornjoj polovini raspona, a u budžetu treba rezerva za skrivene radove."],
      ],
      stepsTitle: "Kako teku radovi i koliko traju",
      stepsLead: "Osveženje stana od 50–70 m² obično traje dve do četiri nedelje rada, ceo ciklus ključ u ruke češće dva do četiri meseca. Plan je po fazama, a ne jedan datum:",
      steps: [
        ["Merenje", "Dolazimo, merimo i beležimo zadatak."],
        ["Predračun i ugovor", "Radovi po stavkama, faze i rokovi na papiru."],
        ["Grubi radovi", "Rušenje, elektrika, vodovod, ravnanje."],
        ["Završni radovi", "Pločice, krečenje, podovi, vrata, uređaji."],
        ["Primopredaja", "Zajednički pregled, otklanjanje primedbi, garancija."],
      ],
      faq: [
        ["Koliko košta renoviranje stana od 50 m² ključ u ruke u Novom Sadu?", "Po ceni od 250–400 €/m², oko 12.500–20.000 € za rad. Materijal je posebno, tačan iznos posle merenja."],
        ["Da li je renoviranje u Novom Sadu jeftinije nego u Beogradu?", "Cene rada u ova dva grada su bliske. Razliku u ponudi obično prave stanje zgrade, obim rušenja i izabrani materijal, a ne grad."],
        ["Koliko traje renoviranje stana?", "Osveženje stana od 50–70 m² obično dve do četiri nedelje, kompletno renoviranje ključ u ruke češće dva do četiri meseca."],
        ["Mogu li da naručim samo kupatilo ili jednu sobu?", "Da. Uzimamo i pojedinačne radove: kupatilo, kuhinju, elektriku, krečenje, pločice."],
        ["Kako ide plaćanje?", "Predračun se deli na faze. Za svaku fazu 50% pre početka i 50% posle prijema te faze."],
      ],
      formTitle: "Merenje stana u Novom Sadu",
      formLead: "Ostavite kontakt i par reči o stanu: deo grada, površina, novogradnja ili starija zgrada. Javićemo se i dogovoriti besplatno merenje.",
      notePh: "Npr. 55 m² na Limanu, kompletno renoviranje, nova elektrika",
      serviceName: "Renoviranje stana u Novom Sadu",
      serviceType: "Renoviranje stana ključ u ruke",
      articles: ["remont-kvartiry-novi-sad", "cena-remonta-kvartiry-50-60-m2", "priemka-kvartiry-v-novostrojke"],
    },
  },
};
