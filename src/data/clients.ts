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
    lead: "2 декабря EPS попросил поднять тариф для домохозяйств на 21,8%. У регулятора 30–60 дней на ответ, потом ещё месяц на уведомление. Пока решение не вышло, быстрые работы на 1–2 дня уже режут расход.",
    problemTitle: "Что происходит",
    problem: [
      "Заявка EPS — плюс 21,8% к тарифу для квартир. Это ещё не решение: AERS может согласовать, урезать или отложить. Даже если подорожание сдвинут, зимний счёт останется.",
      "Красная зона начинается с 1 200 кВт·ч в месяц. Кто греется электричеством — ТА-печью, обогревателем, бойлером — легко туда попадает, особенно в мороз.",
      "Обогреватель почти один к одному переводит киловатт в тепло. Инверторный кондиционер на обогрев на тот же комфорт берёт заметно меньше. Щели в окнах и холодные откосы догревают комнату лишними киловаттами.",
    ],
    note: "Цифры калькулятора — ориентир только по энергии, без сети, акциза и НДС. Красная зона — от 1 200 кВт·ч. Тарифы округлены, точный счёт смотрите у EPS.",
    kwh: "Расход в месяц, кВт·ч",
    now: "Сейчас",
    after: "После +21,8%",
    zone: "Зона",
    green: "зелёная",
    blue: "синяя",
    red: "красная",
    year: "разница за год",
    redHint: "Вы уже в красной зоне. Каждый лишний киловатт здесь самый дорогой.",
    works: "Что делаем и зачем",
    items: [
      ["Окна", "уплотнить или отрегулировать створки", "80–200 €", "Самый дешёвый первый шаг. Щель у створки — это постоянный обогрев улицы."],
      ["Таймеры", "терморегуляторы и таймеры на ТА-печь и бойлер", "40–120 €", "Печь и бойлер не греют пустую квартиру днём и ночью. Таймер режет часы, не комфорт."],
      ["Кондиционер", "инверторный вместо обогревателя", "700–1 500 €", "На обогрев инвертор берёт меньше киловатт, чем масляный или тепловентилятор, на ту же комнату."],
      ["Откосы", "утеплить откосы у окон", "60–180 €", "Холодный откос тянет тепло из комнаты. Утепление убирает эту точку, не трогая весь фасад."],
    ],
    stepsTitle: "Как идём",
    steps: [
      ["Пишете", "Город, что беспокоит, контакт. Можно приложить фото счёта или окон."],
      ["Смотрим", "Приезжаем, называем работу и цену до старта. Без оплаты за выезд."],
      ["Делаем", "Окна и таймеры — обычно за день. Кондиционер — по согласованной дате."],
    ],
    trust: ["Белград и Нови-Сад", "Цена до старта", "Выезд без оплаты", "Мелкие работы за 1–2 дня"],
    faqTitle: "Частые вопросы",
    faq: [
      ["А если подорожание отменят?", "Работы всё равно про расход: щели, таймеры и инвертор уменьшают киловатты и без нового тарифа. Срочность станет меньше, польза останется."],
      ["Это субсидия?", "Нет. Платные работы на 1–2 дня, без ожидания конкурса."],
      ["Сколько реально сэкономит окно?", "Зависит от щели и от того, чем греетесь. На замере скажем, есть ли смысл, или лучше начать с таймера."],
      ["Материалы входят в цену?", "В вилке — работа и типовой материал на окна и таймеры. Кондиционер считаем отдельно: модель плюс монтаж."],
    ],
    cta: "Вызвать мастера",
    formLead: "Город, что нужно сделать, контакт. Заявка уйдёт в Telegram, ответим по делу.",
  },
  en: {
    kicker: "Before the tariff decision",
    h1: "A smaller power bill — before the rise",
    lead: "On 2 December EPS asked for a 21.8% rise for households. The regulator has 30–60 days, then a month to notify people. While that is open, one- or two-day jobs already cut use.",
    problemTitle: "What is happening",
    problem: [
      "The EPS request is not a decision yet. The regulator can approve, cut or delay it. Even if the rise slips, the winter bill stays.",
      "The red band starts at 1,200 kWh a month. Homes heated by electricity — a storage heater, a plug-in heater, a boiler — fall into it easily in a freeze.",
      "A plug-in heater turns almost every kilowatt into heat, one for one. An inverter air conditioner uses noticeably less for the same room. Draughty sashes and cold reveals burn extra kilowatts.",
    ],
    note: "The calculator is an energy-only guide, without network charges, excise or VAT. The red band starts at 1,200 kWh. Rates are rounded; check EPS for the exact bill.",
    kwh: "Monthly use, kWh",
    now: "Now",
    after: "After +21.8%",
    zone: "Band",
    green: "green",
    blue: "blue",
    red: "red",
    year: "a year of difference",
    redHint: "You are already in the red band. Extra kilowatts are dearest here.",
    works: "What we do, and why",
    items: [
      ["Windows", "seal or adjust the sashes", "€80–200", "The cheapest first step. A gap at the sash is a heater for the street."],
      ["Timers", "thermostats and timers on storage heaters and the boiler", "€40–120", "The heater and boiler stop running through an empty day. A timer cuts hours, not comfort."],
      ["Air conditioner", "an inverter unit instead of a heater", "€700–1,500", "On heat, an inverter uses fewer kilowatts than an oil or fan heater for the same room."],
      ["Reveals", "insulate the window reveals", "€60–180", "A cold reveal pulls heat out of the room. Insulation fixes that point without touching the facade."],
    ],
    stepsTitle: "How it goes",
    steps: [
      ["You write", "City, what worries you, a contact. A photo of the bill or the windows helps."],
      ["We look", "We come, name the job and the price before we start. The visit is free."],
      ["We do it", "Windows and timers are usually a day. An air conditioner on an agreed date."],
    ],
    trust: ["Belgrade and Novi Sad", "Price before we start", "Visit with no charge", "Small jobs in 1–2 days"],
    faqTitle: "Questions",
    faq: [
      ["What if the rise is cancelled?", "The jobs cut kilowatts with or without a new tariff. The urgency drops; the use still falls."],
      ["Is this a subsidy?", "No. Paid jobs of one or two days, no waiting for a scheme."],
      ["How much does a window actually save?", "It depends on the gap and how you heat. On the visit we say whether it is worth it, or whether a timer is the better start."],
      ["Are materials included?", "The range covers labour and typical material for windows and timers. An air conditioner is quoted separately: the unit plus fitting."],
    ],
    cta: "Call a fitter",
    formLead: "City, what you need, a contact. The enquiry goes to Telegram.",
  },
  sr: {
    kicker: "Pre odluke o tarifi",
    h1: "Manji račun za struju — pre poskupljenja",
    lead: "2. decembra EPS je tražio rast tarife za domaćinstva od 21,8%. Regulator ima 30–60 dana, pa još mesec za obaveštenje. Dok odluka nije izašla, brzi radovi od 1–2 dana već smanjuju potrošnju.",
    problemTitle: "Šta se dešava",
    problem: [
      "Zahtev EPS-a još nije odluka. Regulator može da odobri, smanji ili odloži. Čak i ako poskupljenje sklizne, zimski račun ostaje.",
      "Crvena zona počinje od 1 200 kWh mesečno. Ko se greje na struju — TA peć, grejalica, bojler — lako ulazi u nju, posebno na mrazu.",
      "Grejalica skoro jedan na jedan pretvara kilovat u toplotu. Inverter klima za isto grejanje uzima manje. Prozori koji dišu i hladne špalete troše dodatne kilovate.",
    ],
    note: "Kalkulator je orijentir samo za energiju, bez mreže, akcize i PDV-a. Crvena zona je od 1 200 kWh. Tarife su zaokružene; tačan račun gledajte kod EPS-a.",
    kwh: "Potrošnja mesečno, kWh",
    now: "Sada",
    after: "Posle +21,8%",
    zone: "Zona",
    green: "zelena",
    blue: "plava",
    red: "crvena",
    year: "razlika na godinu",
    redHint: "Već ste u crvenoj zoni. Svaki dodatni kilovat je ovde najskuplji.",
    works: "Šta radimo i zašto",
    items: [
      ["Prozori", "zaptivanje ili podešavanje krila", "80–200 €", "Najjeftiniji prvi korak. Procep na krilu greje ulicu."],
      ["Tajmeri", "termostati i tajmeri na TA peć i bojler", "40–120 €", "Peć i bojler ne greju prazan stan ceo dan. Tajmer seče sate, ne komfor."],
      ["Klima", "inverter umesto grejalice", "700–1 500 €", "Na grejanju inverter uzima manje kilovata nego uljna ili ventilatorska grejalica za istu sobu."],
      ["Špalete", "izolacija špaleta", "60–180 €", "Hladna špaleta vuče toplotu iz sobe. Izolacija rešava tu tačku, bez fasade."],
    ],
    stepsTitle: "Kako ide",
    steps: [
      ["Pišete", "Grad, šta smeta, kontakt. Može i fotografija računa ili prozora."],
      ["Gledamo", "Dolazimo, kažemo rad i cenu pre početka. Izlazak je bez naplate."],
      ["Radimo", "Prozori i tajmeri obično za dan. Klima po dogovorenom datumu."],
    ],
    trust: ["Beograd i Novi Sad", "Cena pre početka", "Izlazak bez naplate", "Sitni radovi za 1–2 dana"],
    faqTitle: "Pitanja",
    faq: [
      ["A ako poskupljenje otkažu?", "Radovi i dalje seku kilovate, i bez nove tarife. Hitnost padne, korist ostane."],
      ["Da li je ovo subvencija?", "Ne. Plaćeni radovi od 1–2 dana, bez čekanja konkursa."],
      ["Koliko prozor stvarno uštedi?", "Zavisi od procepa i od toga čime se grejete. Na izlasku kažemo da li ima smisla, ili je bolje početi od tajmera."],
      ["Da li je materijal u ceni?", "U rasponu su rad i tipičan materijal za prozore i tajmere. Klimu računamo posebno: uređaj plus montaža."],
    ],
    cta: "Pozovi majstora",
    formLead: "Grad, šta treba, kontakt. Upit ide na Telegram.",
  },
} as const;

export const estimateCopy = {
  ru: {
    kicker: "Для агентств",
    h1: "Смета ремонта к объявлению о продаже",
    lead: "Покупателя старого фонда пугает не цена квартиры, а неизвестная цена ремонта. Даём агентству бесплатно три варианта сметы — косметика, средний, под ключ — чтобы приложить к объявлению или показу.",
    problemTitle: "В чём затык",
    problem: [
      "В октябре–ноябре спрос просел: покупатели дольше думают и сильнее торгуются. Часть из них уходит со «стандарта» на квартиры поменьше и в старом фонде.",
      "Старый фонд продаётся хуже не из-за стен, а из-за вопроса «а сколько ещё вложить». Без цифры показ превращается в торг на ощущениях.",
      "Агенту нужна не проверка квартиры, а инструмент продаж: цифра, которую можно положить рядом с ценой.",
    ],
    why: "Что получает агентство",
    points: [
      "Три уровня сметы бесплатно. Можно приложить к объявлению, отправить в чат или показать на просмотре.",
      "Покупатель видит порядок цены до торга. Возражений «там неизвестно сколько» становится меньше.",
      "Заказ на ремонт после покупки — наш. Агентству ничего не нужно организовывать.",
    ],
    levels: "Три уровня, только работа",
    rows: [
      ["Косметика", "покраска, пол, мелкая замена. Квартира уже жилая, нужно освежить.", "30–55 €/м²"],
      ["Средний", "стены, один санузел, часть инженерии. Жить можно, но устарело.", "120–200 €/м²"],
      ["Под ключ", "демонтаж, электрика и сантехника, отделка. Квартира под полную переделку.", "250–400 €/м²"],
    ],
    foot: "Ориентир по рынку Белграда, только работа, материалы отдельно. Точную смету фиксируем после замера — её и отдаём агенту.",
    stepsTitle: "Как это выглядит",
    steps: [
      ["Присылаете объект", "Адрес или ссылка на объявление, площадь, что видно по фото."],
      ["Даём три цифры", "Косметика, средний, под ключ — диапазон за м² и итог на площадь."],
      ["Кладёте в объявление", "Покупатель видит порядок. Если берёт ремонт — работаем с ним напрямую."],
    ],
    trust: ["Бесплатно для агентства", "Три уровня, не одна цифра", "Фиксируем после замера", "Белград и Нови-Сад"],
    faqTitle: "Вопросы агентов",
    faq: [
      ["Это обязанность что-то заказать?", "Нет. Смета для объявления бесплатная и ни к чему не обязывает."],
      ["Чья это смета для покупателя?", "NOVA. Покупатель видит, кто будет делать, и может написать напрямую."],
      ["Насколько точные цифры?", "До замера — рыночный коридор. После замера — фиксированная смета по работам."],
      ["Работаете только со старым фондом?", "Нет. Старый фонд — где цифра нужнее всего. Новостройку тоже считаем."],
    ],
    cta: "Запросить смету к объекту",
    formLead: "Агентство, адрес или ссылка на объявление, контакт. Ответим со сметой, не с презентацией.",
  },
  en: {
    kicker: "For agencies",
    h1: "A renovation quote for the sale listing",
    lead: "A buyer of an older flat is put off less by the asking price than by an unknown renovation cost. We give the agency a free quote in three versions — cosmetic, mid, turnkey — to attach to the listing or the viewing.",
    problemTitle: "Where it stalls",
    problem: [
      "Demand eased in October and November: buyers take longer and bargain harder. Some of them move from newer stock to smaller flats in older buildings.",
      "Older stock sells slowly not because of the walls, but because of “how much more will this cost”. Without a figure, a viewing turns into a guess.",
      "An agent does not need an inspection. They need a sales tool: a number that can sit next to the price.",
    ],
    why: "What the agency gets",
    points: [
      "Three quote levels, free. Attach them to the listing, send them in chat, or show them at the viewing.",
      "The buyer sees the order of cost before the bargain. “We have no idea what it will cost” comes up less.",
      "The renovation after the sale is ours. The agency does not have to organise anything.",
    ],
    levels: "Three levels, labour only",
    rows: [
      ["Cosmetic", "paint, floor, small replacements. The flat is liveable, it needs a refresh.", "€30–55/m²"],
      ["Mid", "walls, one bathroom, part of the services. You can live there, but it is dated.", "€120–200/m²"],
      ["Turnkey", "strip-out, electrics and plumbing, finishes. A full redo.", "€250–400/m²"],
    ],
    foot: "A Belgrade market guide, labour only, materials separate. We fix the real figure after a measure — that is the one the agent gets.",
    stepsTitle: "How it looks",
    steps: [
      ["You send the flat", "Address or listing link, floor area, what the photos show."],
      ["We give three figures", "Cosmetic, mid, turnkey — a range per m² and a total for the area."],
      ["You put it on the listing", "The buyer sees the order of cost. If they take the work, we deal with them directly."],
    ],
    trust: ["Free for the agency", "Three levels, not one figure", "Fixed after a measure", "Belgrade and Novi Sad"],
    faqTitle: "Questions from agents",
    faq: [
      ["Does this oblige anyone to order?", "No. The listing quote is free and commits no one."],
      ["Whose quote does the buyer see?", "NOVA. The buyer sees who would do the work and can write to us directly."],
      ["How exact are the figures?", "Before a measure, a market range. After a measure, a fixed quote by trade."],
      ["Only older buildings?", "No. Older stock is where a figure helps most. We quote new builds too."],
    ],
    cta: "Ask for a quote on a flat",
    formLead: "Agency, address or listing link, contact. You get a quote, not a pitch.",
  },
  sr: {
    kicker: "Za agencije",
    h1: "Predračun renoviranja uz oglas",
    lead: "Kupca starogradnje plaši manje cena stana, a više nepoznata cena radova. Agenciji dajemo besplatno tri varijante — kozmetika, srednji, ključ u ruke — da ih priloži oglasu ili obilasku.",
    problemTitle: "Gde zapinje",
    problem: [
      "U oktobru i novembru potražnja je pala: kupci duže razmišljaju i više cenkaju. Deo njih prelazi sa novije gradnje na manje stanove u starom fondu.",
      "Starogradnja ide sporije ne zbog zidova, nego zbog pitanja „koliko još treba uložiti“. Bez cifre obilazak postaje cenkanje na osećaj.",
      "Agentu ne treba pregled stana. Treba alat za prodaju: cifra koja može da stoji pored cene.",
    ],
    why: "Šta agencija dobija",
    points: [
      "Tri nivoa predračuna, besplatno. Može uz oglas, u poruku ili na obilasku.",
      "Kupac vidi red veličine pre cenkanja. „Ne zna se koliko će koštati“ ređe iskače.",
      "Narudžbina posle kupovine je naša. Agencija ne mora ništa da organizuje.",
    ],
    levels: "Tri nivoa, samo rad",
    rows: [
      ["Kozmetika", "krečenje, pod, sitna zamena. Stan je za život, treba osveženje.", "30–55 €/m²"],
      ["Srednji", "zidovi, jedno kupatilo, deo instalacija. Može se živeti, ali je zastarelo.", "120–200 €/m²"],
      ["Ključ u ruke", "rušenje, struja i voda, završnica. Stan za potpunu preradu.", "250–400 €/m²"],
    ],
    foot: "Okvir za beogradsko tržište, samo rad, materijal posebno. Tačan iznos fiksiramo posle merenja — taj i dajemo agentu.",
    stepsTitle: "Kako izgleda",
    steps: [
      ["Šaljete objekat", "Adresa ili link oglasa, kvadratura, šta se vidi na fotografijama."],
      ["Dajemo tri cifre", "Kozmetika, srednji, ključ u ruke — raspon po m² i ukupno na površinu."],
      ["Stavljate u oglas", "Kupac vidi red veličine. Ako uzme radove — radimo direktno sa njim."],
    ],
    trust: ["Besplatno za agenciju", "Tri nivoa, ne jedna cifra", "Fiksiramo posle merenja", "Beograd i Novi Sad"],
    faqTitle: "Pitanja agenata",
    faq: [
      ["Da li ovo obavezuje na narudžbinu?", "Ne. Predračun za oglas je besplatan i ništa ne obavezuje."],
      ["Čiji je predračun za kupca?", "NOVA. Kupac vidi ko bi radio i može da nam piše direktno."],
      ["Koliko su cifre tačne?", "Pre merenja — tržišni raspon. Posle merenja — fiksan predračun po radovima."],
      ["Samo starogradnja?", "Ne. Stari fond je tamo gde cifra najviše pomaže. Računamo i novogradnju."],
    ],
    cta: "Zatraži predračun za objekat",
    formLead: "Agencija, adresa ili link oglasa, kontakt. Odgovaramo predračunom, ne prezentacijom.",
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
