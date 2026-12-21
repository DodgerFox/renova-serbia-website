export type Lang = "ru" | "en" | "sr";

export const PHONE_E164 = "381637550611";
export const PHONE_DISPLAY = "+381 63 755 06 11";
export const TELEGRAM_URL = "https://t.me/alekseichernovv";
export const TELEGRAM_LABEL = "@alekseichernovv";
export const VIBER_URL = "viber://chat?number=%2B381637550611";
export const EMAIL = "alekseichernovofficial@gmail.com";

type L = Record<Lang, string>;

const t = (ru: string, en: string, sr: string): L => ({ ru, en, sr });

export const services: { n: string; low: number; high: number; title: L; text: L; detail: L }[] = [
  { n: "01", low: 10, high: 18, title: t("Демонтаж и перепланировка", "Demolition and layout", "Rušenje i pregradnja"), text: t("Снос перегородок, вывоз мусора, подготовка под новую планировку.", "Taking down partitions, waste removal, ready for a new layout.", "Rušenje pregrada, odvoz šuta, priprema za novu raspodelu."), detail: t("Снимаем перегородки, старую плитку, стяжку и покрытия. Мусор пакуем и вывозим. После этого помещение готово под новую планировку.", "We take down partitions, old tile, screed and finishes, then bag and remove the waste. The room is then ready for a new layout.", "Skidamo pregrade, staru keramiku, košuljicu i obloge. Šut pakujemo i odvozimo. Posle toga prostor je spreman za novu raspodelu.") },
  { n: "02", low: 20, high: 35, title: t("Электрика", "Electrical", "Elektrika"), text: t("Новая разводка, щиток, точки света и розетки по схеме.", "New wiring, board, lights and sockets to plan.", "Nova instalacija, tabla, rasveta i utičnice po šemi."), detail: t("Новая разводка, щиток и автоматы, точки света и розетки по схеме. Штробы заделываем. Кабель и фурнитура считаются отдельно.", "New wiring, a board and breakers, lights and sockets to plan. We close the chases. Cable and fittings are priced apart.", "Nova instalacija, tabla i osigurači, rasveta i utičnice po šemi. Šliceve zatvaramo. Kabl i oprema idu odvojeno.") },
  { n: "03", low: 85, high: 130, title: t("Сантехника", "Plumbing", "Vodovod"), text: t("Перенос стояков, скрытая разводка, подключение сантехники. Цена за м² мокрой зоны.", "Moving risers, concealed pipes, fitting sanitaryware. Price per m² of wet area.", "Pomeranje vertikala, skrivena instalacija, priključak sanitarija. Cena po m² mokre zone."), detail: t("Перенос стояков, скрытая разводка воды и канализации, выводы под смесители, инсталляцию и технику. Цена за м² мокрой зоны, не всей квартиры. Трубы и приборы отдельно.", "Moving risers, concealed water and waste pipes, outlets for taps, a frame and appliances. The rate is per m² of wet area, not the whole flat. Pipes and fittings are separate.", "Pomeranje vertikala, skrivena voda i kanalizacija, izvodi za slavine, ugradni vodokotlić i aparate. Cena je po m² mokre zone, ne celog stana. Cevi i oprema odvojeno.") },
  { n: "04", low: 5, high: 12, title: t("Штукатурка", "Plaster", "Malterisanje"), text: t("Выравнивание стен по маякам, углы и откосы.", "Walls on guides, corners and window reveals.", "Ravnanje zidova po vodilicama, uglovi i špaletne."), detail: t("Выравниваем стены по маякам, выводим углы и откосы. Готовая плоскость идёт под шпаклёвку или плитку. Смесь считается отдельно.", "Walls go on guides, with corners and window reveals. The plane is ready for skim or tile. The mix is priced apart.", "Zidove ravnamo po vodilicama, izvodimo uglove i špaletne. Ravan zid ide pod glet ili pločice. Smeša se računa odvojeno.") },
  { n: "05", low: 8, high: 14, title: t("Стяжка пола", "Floor screed", "Košuljica"), text: t("Стяжка под плитку, ламинат и тёплый пол.", "Screed for tile, laminate and underfloor heating.", "Košuljica za pločice, laminat i podno grejanje."), detail: t("Стяжка под плитку, ламинат и тёплый пол, с уровнем по маякам. Смесь и нагревательный контур в материалы не входят.", "A screed for tile, laminate and underfloor heating, levelled on guides. The mix and the heating loop are materials, not this rate.", "Košuljica za pločice, laminat i podno grejanje, po vodilicama. Smeša i grejni krug nisu u ovoj ceni.") },
  { n: "06", low: 14, high: 26, title: t("Гипсокартон", "Drywall", "Gips-karton"), text: t("Перегородки, ниши, короба и потолочные конструкции.", "Partitions, niches, boxing and ceiling builds.", "Pregrade, niše, kutije i plafonske konstrukcije."), detail: t("Перегородки, ниши, короба и зашивка инсталляции. Каркас собираем по размерам. Лист, профиль и утеплитель идут отдельно.", "Partitions, niches, boxing and lining around a cistern frame. The frame is built to size. Board, profile and insulation are separate.", "Pregrade, niše, kutije i obloga ugradnog vodokotlića. Konstrukciju radimo po meri. Tabla, profil i izolacija idu odvojeno.") },
  { n: "07", low: 5, high: 9, title: t("Шпаклёвка и покраска", "Skim and paint", "Gletovanje i krečenje"), text: t("Чистовая подготовка и покраска жилых комнат.", "Finish prep and paint for living rooms.", "Fino gletovanje i krečenje stambenih soba."), detail: t("Шпаклёвка, шлифовка и покраска стен и потолка в жилых комнатах. Грунт и краска отдельно. Считается за м² стены и потолка, не пола.", "Skim, sanding and paint on walls and ceilings in living rooms. Primer and paint are separate. The rate is per m² of wall and ceiling, not floor.", "Gletovanje, brušenje i krečenje zidova i plafona u sobama. Podloga i boja odvojeno. Računa se po m² zida i plafona, ne poda.") },
  { n: "08", low: 25, high: 40, title: t("Плитка и ламинат", "Tile and laminate", "Pločice i laminat"), text: t("Крупный формат, затирка, подрезка, укладка пола.", "Large format, grout, cuts and floor laying.", "Veliki format, fugovanje, sečenje, postavljanje poda."), detail: t("Укладка крупного формата на пол и стены, подрезка, затирка, укладка ламината. Плитка, ламинат и затирка покупаются отдельно.", "Large-format tile on floors and walls, cuts, grout, and laminate laying. Tile, laminate and grout are bought separately.", "Postavljanje velikog formata na pod i zidove, sečenje, fugovanje i laminat. Pločice, laminat i fuga kupuju se odvojeno.") },
  { n: "09", low: 20, high: 40, title: t("Двери и окна", "Doors and windows", "Vrata i prozori"), text: t("Установка межкомнатных дверей и подоконников. Цена за м² проёма.", "Fitting interior doors and sills. Price per m² of opening.", "Ugradnja sobnih vrata i klupica. Cena po m² otvora."), detail: t("Установка межкомнатных дверей, наличников и подоконников, подгонка зазоров. Цена за м² проёма. Полотно и фурнитура отдельно.", "Fitting interior doors, architraves and sills, and setting the gaps. The rate is per m² of opening. The leaf and the hardware are separate.", "Ugradnja sobnih vrata, lajsni i klupica, nameštanje zazora. Cena je po m² otvora. Krilo i okov odvojeno.") },
  { n: "10", low: 12, high: 22, title: t("Потолки", "Ceilings", "Plafoni"), text: t("Натяжные и гипсокартонные потолки со светом.", "Stretch and drywall ceilings with lighting.", "Zategnuti i gipsani plafoni sa rasvetom."), detail: t("Гипсокартонный или натяжной потолок, закладные под светильники и обход коробов. Полотно, профиль и свет считаются отдельно.", "A drywall or stretch ceiling, with backing for lights and boxing where needed. The sheet, profile and lights are priced apart.", "Gipsani ili zategnuti plafon, priprema za svetiljke i obilazak kutija. Platno, profil i rasveta idu odvojeno.") },
];

export const steps: { n: string; title: L; text: L }[] = [
  { n: "01", title: t("Замер", "Measure", "Merenje"), text: t("Приезжаем в Белград или Нови-Сад, снимаем размеры и фиксируем задачу.", "We come to Belgrade or Novi Sad, measure and lock the brief.", "Dolazimo u Beograd ili Novi Sad, merimo i beležimo zadatak.") },
  { n: "02", title: t("Смета", "Quote", "Predračun"), text: t("Разбивка по работам и материалам. Цена работ — за м².", "Split into labour and materials. Labour is priced per m².", "Razdvojeno na radove i materijal. Rad se računa po m².") },
  { n: "03", title: t("Работы", "Work", "Radovi"), text: t("График по этапам. За каждый этап 50% до старта и 50% после приёмки.", "Scheduled in stages. Each stage is 50% before it starts and 50% after acceptance.", "Raspored po fazama. Svaka faza: 50% pre početka i 50% posle prijema.") },
  { n: "04", title: t("Сдача", "Handover", "Primopredaja"), text: t("Совместный осмотр, устранение замечаний, гарантия на работы.", "Walkthrough together, snagging, warranty on the work.", "Zajednički pregled, otklanjanje primedbi, garancija na rad.") },
];

export const included: L[] = [
  t("Выезд и замер без оплаты", "Site visit and measure at no charge", "Dolazak i merenje bez naknade"),
  t("Все работы считаются за м², материалы отдельно", "All labour is priced per m², materials separate", "Svi radovi se računaju po m², materijal odvojeno"),
  t("Каждый этап: 50% предоплата и 50% после приёмки", "Each stage: 50% before and 50% after acceptance", "Svaka faza: 50% avans i 50% posle prijema"),
  t("Укрывка пола и вывоз строительного мусора", "Floor protection and waste removal", "Zaštita poda i odvoz šuta"),
  t("Фотоотчёт по этапам", "Photo updates by stage", "Foto-izveštaj po fazama"),
  t("Гарантия на выполненные работы", "Warranty on completed work", "Garancija na izvedene radove"),
];

export const reviews: { name: string; photo: string; text: L; when: L }[] = [
  {
    name: "Den Kuzminov",
    photo: "/reviews/den.jpg",
    text: t(
      "Хочу выразить глубокую благодарность команде NOVA Renovation! Настоящие профессионалы, которым можно доверить дом. Внимание к деталям, качество работы и ответственный подход впечатляют. Видно, что вкладывают душу в каждый проект и стремятся не просто отремонтировать, а создать действительно красивое и удобное пространство. Отдельно отмечу вкус, педантичность и стремление к совершенству. Рекомендую всем, кто ценит качество, стиль и профессионализм!",
      "I want to express my deepest gratitude to the NOVA Renovation team! They are true professionals, and you can truly trust them with your home. Their attention to detail, quality workmanship, and responsible approach are impressive. It's clear they put their heart into every project and strive to create a truly beautiful, comfortable space. I'd especially highlight their aesthetic taste, meticulousness, and commitment to perfection. I definitely recommend NOVA Renovation to anyone who values quality, style, and professionalism!",
      "Želim da izrazim duboku zahvalnost timu NOVA Renovation! Pravi su profesionalci, kojima se kuća može poveriti. Pažnja na detalje, kvalitet rada i odgovoran pristup ostavljaju utisak. Vidi se da ulažu dušu u svaki projekat i teže ne samo da renoviraju, već da stvore zaista lep i udoban prostor. Posebno ističem ukus, pedantnost i težnju ka savršenstvu. Preporučujem svima koji cene kvalitet, stil i profesionalizam!"
    ),
    when: t("неделю назад", "a week ago", "pre nedelju dana"),
  },
  {
    name: "Mariia",
    photo: "/reviews/mariia.jpg",
    text: t(
      "Спасибо бригаде NOVA за снятие груза забот по ремонту! Очень облегчили жизнь. Нужно было освежить квартиру, в которой было невозможно жить: плесень, плитка уже сыпалась... Ребята приехали, все обсудили, составили смету, решили какие материалы лучше подойдут, выбрали решения подешевле и сделали реально хорошо! Еще и общаться приятно. Я довольна!",
      "Thank you to the NOVA crew for taking the renovation off my hands! They made life much easier. The apartment was unlivable — mould, tile already falling off. The guys came, we talked it through, they made a quote, chose the right materials, picked the cheaper solutions, and did a genuinely good job. Pleasant to deal with too. I'm happy!",
      "Hvala ekipi NOVA što su skinuli teret renoviranja! Mnogo su olakšali život. Trebalo je osvežiti stan u kom se nije moglo živeti: buđ, pločice su već otpadale... Momci su došli, sve prošli, napravili predračun, odabrali materijale, izabrali jeftinija rešenja i uradili stvarno dobro! I prijatno se komunicira. Zadovoljna sam!"
    ),
    when: t("неделю назад", "a week ago", "pre nedelju dana"),
  },
  {
    name: "Никита Барабанов",
    photo: "/reviews/semyon.jpg",
    text: t(
      "Хочу выразить искреннюю благодарность этой команде за отличную работу! Помогли с ремонтом дома: сделали под ключ во всех комнатах, включая санузел. Результат превзошёл ожидания — всё было действительно на высоте! Приятно было работать и общаться. Всегда готовы предложить решения, подсказать лучший способ, и, что важно, помогли сэкономить значительную сумму благодаря грамотному подходу и оптимизации затрат. Доволен результатом и уверенно рекомендую.",
      "I want to express my sincere gratitude to this team for their excellent work! They helped me with my house renovation: turnkey in every room, including the bathroom. The result exceeded my expectations — everything was truly superb! A pleasure to work and communicate with. Always ready to offer solutions, suggest the best way, and, most importantly, they helped me save a significant amount thanks to their competent approach and cost optimisation. Very pleased with the result and confidently recommend this team.",
      "Želim da izrazim iskrenu zahvalnost ovom timu za odličan rad! Pomogli su mi sa renoviranjem kuće: uradili su ključ u ruke u svim sobama, uključujući kupatilo. Rezultat je nadmašio očekivanja — sve je bilo zaista na visokom nivou! Prijatno je bilo raditi i komunicirati. Uvek spremni da ponude rešenja, predlože najbolji način i, što je važno, pomogli su da uštedim značajnu sumu zahvaljujući kompetentnom pristupu i optimizaciji troškova. Zadovoljan sam rezultatom i sa sigurnošću preporučujem."
    ),
    when: t("2 дня назад", "2 days ago", "pre 2 dana"),
  },
  {
    name: "Закс Клейтон",
    photo: "/reviews/zaks.jpg",
    text: t(
      "Очень доволен результатом! Работают эффективно, план объясняют ясно, а итоговый результат выше всяких похвал!",
      "I'm very pleased with the results! They work efficiently, explain the plan clearly, and the final result is beyond praise!",
      "Veoma sam zadovoljan rezultatom! Rade efikasno, plan objašnjavaju jasno, a krajnji rezultat je iznad svake pohvale!"
    ),
    when: t("неделю назад", "a week ago", "pre nedelju dana"),
  },
];

export const faqs: { q: L; a: L }[] = [
  { q: t("Работаете только в Белграде?", "Only Belgrade?", "Radite samo u Beogradu?"), a: t("Основная география — Белград и Нови-Сад. Объекты рядом обсуждаем отдельно после замера.", "Belgrade and Novi Sad are the core area. Nearby jobs we discuss after a measure.", "Osnova su Beograd i Novi Sad. Objekte u blizini dogovaramo posle merenja.") },
  { q: t("Можно заказать только санузел или одну комнату?", "Can I book just a bathroom or one room?", "Mogu samo kupatilo ili jedna soba?"), a: t("Да. Берём и точечные работы: санузел, кухня, электрика, покраска, плитка.", "Yes. Bathroom, kitchen, electrics, paint or tile on their own are fine.", "Da. Uzimamo i pojedinačne radove: kupatilo, kuhinju, elektriku, krečenje, pločice.") },
  { q: t("Материалы ваши или наши?", "Your materials or ours?", "Vaš materijal ili naš?"), a: t("Как удобнее. Можем закупить по смете или работать с тем, что уже купили вы.", "Either way. We can buy to the quote, or use what you already have.", "Kako vam odgovara. Možemo nabaviti po predračunu ili raditi sa vašim materijalom.") },
  { q: t("Как считаются цены?", "How are prices calculated?", "Kako se računaju cene?"), a: t("На все виды работ цена указана за квадратный метр, только работа. Итог — ставка × площадь после замера.", "Every trade is priced per square metre, labour only. The total is the rate times the measured area.", "Svaka vrsta radova ima cenu po kvadratu, samo rad. Zbir je cena × izmerena površina.") },
  { q: t("Как проходит оплата?", "How does payment work?", "Kako ide plaćanje?"), a: t("Смета делится на этапы. За каждый этап — 50% предоплата до начала работ и 50% после приёмки этого этапа.", "The quote is split into stages. Each stage is 50% before that work starts and 50% after that stage is accepted.", "Predračun se deli na faze. Za svaku fazu — 50% avans pre početka i 50% posle prijema te faze.") },
  { q: t("Есть гарантия?", "Is there a warranty?", "Ima li garancije?"), a: t("Да, на работы бригады. Срок фиксируем в договоре вместе с перечнем работ.", "Yes, on our work. The term sits in the contract with the scope.", "Da, na naše radove. Rok stoji u ugovoru uz spisak radova.") },
];

/** Photos are Unsplash stock (see photo-credits.ts), not NOVA projects: captions describe the level, never "our work". */
export const showcases: { src: string; alt: L; label: L; kicker: L; title: L; text: L; commercial?: boolean }[] = [
  {
    src: "/photos/living-beige.webp",
    alt: t("Светлая гостиная в бежевых тонах с большим окном", "A light beige living room with a large window", "Svetla dnevna soba u bež tonovima sa velikim prozorom"),
    label: t("Квартиры", "Apartments", "Stanovi"),
    kicker: t("Квартиры", "Apartments", "Stanovi"),
    title: t("Квартира под ключ", "A flat, turnkey", "Stan ključ u ruke"),
    text: t("От демонтажа и инженерии до стен, плитки и покраски. Цена за м² после замера.", "From strip-out and services to walls, tile and paint. Priced per m² after a measure.", "Od rušenja i instalacija do zidova, pločica i krečenja. Cena po m² posle merenja."),
  },
  {
    src: "/photos/commercial-hall.webp",
    alt: t("Светлый коммерческий зал с колоннами, витражами и галереей, готовый к отделке", "A bright commercial hall with columns, tall windows and a mezzanine, ready for fit-out", "Svetao poslovni prostor sa stubovima, visokim prozorima i galerijom, spreman za obradu"),
    commercial: true,
    label: t("Коммерция", "Commercial", "Komercijala"),
    kicker: t("Помещения", "Premises", "Lokali"),
    title: t("Офис, кафе, магазин", "Office, café, shop", "Kancelarija, kafić, radnja"),
    text: t("Отделка коммерции под сдачу арендатору или под открытие.", "A commercial fit-out for a tenant handover or an opening.", "Završnica komercijalnog prostora za predaju zakupcu ili otvaranje."),
  },
  {
    src: "/photos/bath-light.webp",
    alt: t("Светлый санузел с окном, раковиной и плиткой на полу", "A bright bathroom with a window, a sink and tiled floor", "Svetlo kupatilo sa prozorom, lavaboom i pločicama na podu"),
    label: t("Санузел", "Bathroom", "Kupatilo"),
    kicker: t("Мокрые зоны", "Wet rooms", "Mokre zone"),
    title: t("Санузел под ключ", "A full bathroom", "Kupatilo ključ u ruke"),
    text: t("Гидроизоляция, скрытая разводка, плитка и подключение сантехники.", "Tanking, concealed pipes, tile and fitting the sanitaryware.", "Hidroizolacija, skrivena instalacija, pločice i priključak sanitarija."),
  },
  {
    src: "/photos/kitchen-white.webp",
    alt: t("Светлая кухня с островом, барными стульями и техникой", "A light kitchen with an island, bar stools and appliances", "Svetla kuhinja sa ostrvom, barskim stolicama i aparatima"),
    label: t("Кухня", "Kitchen", "Kuhinja"),
    kicker: t("Кухни", "Kitchens", "Kuhinje"),
    title: t("Кухня без мебели", "Kitchen, furniture aside", "Kuhinja bez nameštaja"),
    text: t("Фартук, пол, электрика и выводы под технику. Мебель не входит.", "Splashback, floor, electrics and outlets. Furniture is not included.", "Keramička traka, pod, elektrika i izvodi. Nameštaj nije uračunat."),
  },
];

/** Reference level, illustrated with stock photos. */
export const gallery: { src: string; alt: L; title: L; caption: L }[] = [
  {
    src: "/photos/finish-tile.webp",
    alt: t("Стена ванной, облицованная крупноформатной белой плиткой под мрамор с тонкими ровными швами", "A bathroom wall clad in large-format white marble-look tile with thin, even joints", "Zid kupatila obložen velikim belim pločicama u izgledu mermera sa tankim ravnim fugama"),
    title: t("Плитка", "Tile", "Pločice"),
    caption: t("Тонкие ровные швы и одна плоскость без перепадов", "Thin, even joints and one flat plane with no lips", "Tanke ravne fuge i jedna ravan bez stepenika"),
  },
  {
    src: "/photos/plaster-hands.webp",
    alt: t("Мастер выравнивает стену шпателем, крупный план рук", "A tradesman skims a wall with a trowel, close-up of hands", "Majstor gleta zid špahtlom, krupni plan ruku"),
    title: t("Штукатурка", "Plaster", "Malter"),
    caption: t("Стены под чистовую: ровная плоскость и углы", "Walls ready to finish: a flat plane and true corners", "Zidovi spremni za završnicu: ravna površina i uglovi"),
  },
  {
    src: "/photos/kitchen-marble.webp",
    alt: t("Светлая кухня с мраморным фартуком, островом и подсветкой", "A light kitchen with a marble splashback, an island and under-cabinet lighting", "Svetla kuhinja sa mermernom trakom, ostrvom i osvetljenjem"),
    title: t("Кухня", "Kitchen", "Kuhinja"),
    caption: t("Фартук, пол и аккуратные выводы под технику", "Splashback, floor and tidy outlets for appliances", "Traka, pod i uredni izvodi za aparate"),
  },
  {
    src: "/photos/finish-paint.webp",
    alt: t("Рука красит светлую стену валиком", "A hand rolls paint onto a light-coloured wall", "Ruka valjkom kreči svetao zid"),
    title: t("Покраска", "Paint", "Krečenje"),
    caption: t("Подготовка и два слоя по ровному основанию", "Prep and two coats on an even base", "Priprema i dva sloja na ravnoj podlozi"),
  },
  {
    src: "/photos/finish-interior.webp",
    alt: t("Современная гостиная с камином, большими окнами в деревянных рамах и светлым диваном", "A modern living room with a fireplace, tall wood-framed windows and a light sofa", "Moderna dnevna soba sa kaminom, velikim prozorima u drvenim ramovima i svetlom sofom"),
    title: t("Интерьер", "Interior", "Enterijer"),
    caption: t("Тёплые тона и мягкий дневной свет", "Warm tones and soft daylight", "Topli tonovi i meka dnevna svetlost"),
  },
  {
    src: "/photos/tile-teal.webp",
    alt: t("Белая плитка со вставкой из зелёной плитки в рамке", "White tile with a framed insert of green tile", "Bele pločice sa ugrađenim okvirom od zelenih pločica"),
    title: t("Облицовка", "Cladding", "Obloga"),
    caption: t("Акцентная вставка и чёткие линии швов", "An accent insert and crisp joint lines", "Akcenat u pločicama i oštre linije fuga"),
  },
];

export type JobKind = "cosmetic" | "turnkey" | "bath" | "kitchen";

export const jobKinds: { id: JobKind; low: number; high: number; label: L; hint: L }[] = [
  { id: "cosmetic", low: 30, high: 55, label: t("Косметика", "Refresh", "Osveženje"), hint: t("Покраска и пол, без переноса инженерии", "Paint and floors, no services moved", "Krečenje i pod, bez pomeranja instalacija") },
  { id: "turnkey", low: 250, high: 400, label: t("Под ключ", "Turnkey", "Ključ u ruke"), hint: t("Демонтаж, инженерия и чистовая, сумма за м²", "Strip-out, services and finish, per m²", "Rušenje, instalacije i završnica, po m²") },
  { id: "bath", low: 180, high: 280, label: t("Санузел", "Bathroom", "Kupatilo"), hint: t("Гидроизоляция, плитка, сантехника — за м²", "Tanking, tile, plumbing — per m²", "Hidroizolacija, pločice, vodovod — po m²") },
  { id: "kitchen", low: 50, high: 90, label: t("Кухня", "Kitchen", "Kuhinja"), hint: t("Фартук, пол, электрика. Мебель не входит", "Splashback, floor, electrics. Furniture excluded", "Keramička traka, pod, elektrika. Nameštaj nije uračunat") },
];

export function estimate(kind: JobKind, area: number) {
  const rate = jobKinds.find((job) => job.id === kind)!;
  return {
    low: Math.round(rate.low * area),
    high: Math.round(rate.high * area),
    perLow: rate.low,
    perHigh: rate.high,
  };
}

export const openings: { title: L; text: L }[] = [
  { title: t("Штукатур-маляр", "Plasterer and painter", "Malterer i moler"), text: t("Маяки, шпаклёвка и покраска жилых комнат.", "Guides, skim coat and paint in living rooms.", "Vodilice, glet i krečenje stambenih soba.") },
  { title: t("Плиточник", "Tiler", "Keramičar"), text: t("Крупный формат, санузлы, ровная плоскость и затирка.", "Large format, bathrooms, a flat plane and grout.", "Veliki format, kupatila, ravna površina i fugovanje.") },
  { title: t("Электрик", "Electrician", "Električar"), text: t("Новая разводка, щиток и точки по схеме.", "New wiring, board and points to plan.", "Nova instalacija, tabla i tačke po šemi.") },
  { title: t("Сантехник", "Plumber", "Vodoinstalater"), text: t("Скрытая разводка и перенос стояков.", "Concealed pipes and moving risers.", "Skrivena instalacija i pomeranje vertikala.") },
  { title: t("Гипсокартон", "Drywall", "Gips-karton"), text: t("Перегородки, ниши и короба.", "Partitions, niches and boxing.", "Pregrade, niše i kutije.") },
  { title: t("Универсал", "All-round finisher", "Univerzalni majstor"), text: t("Демонтаж, штукатурка, шпаклёвка, покраска и гипсокартон. Закрывает смежные этапы.", "Strip-out, plaster, skim, paint and drywall. Covers the neighbouring stages.", "Rušenje, malter, glet, krečenje i gips-karton. Zatvara susedne faze.") },
];

export const crewConditions: L[] = [
  t("Объекты в Белграде и Нови-Саде, работаете в составе бригады.", "Sites in Belgrade and Novi Sad, as part of the crew.", "Objekti u Beogradu i Novom Sadu, rad u sastavu ekipe."),
  t("Оплата за сданный объём: закрыли этап — расчёт в евро.", "Pay for finished volume: close a stage, get paid in euros.", "Isplata za predatu količinu: zatvorena faza — obračun u evrima."),
  t("Ставку называем по специальности до выхода на объект.", "The rate is agreed by trade before you start.", "Cenu dogovaramo po struci pre izlaska na objekat."),
  t("Свой инструмент — плюс. Расходники есть на объекте.", "Your own tools are a plus. Consumables are on site.", "Sopstveni alat je prednost. Potrošni materijal je na objektu."),
  t("Можно выйти на один этап или остаться в постоянном составе.", "Join for one stage, or stay on the crew.", "Možete na jednu fazu ili da ostanete u stalnom sastavu."),
  t("На объекте говорят по-русски. Сербский на старте не обязателен.", "Russian is spoken on site. Serbian is not required to start.", "Na objektu se govori ruski. Srpski na početku nije obavezan."),
];

export const jobsCopy = {
  ru: {
    title: "Работа для мастеров",
    lead: "Ищем людей в бригаду NOVA. Нужен чистый результат и умение держать этап, а не обещание «сделаем быстро».",
    conditions: "Условия",
    openings: "Открытые места",
    apply: "Связаться",
    applyNote: "Откроется выбор: звонок, WhatsApp, Telegram, Viber или почта.",
  },
  en: {
    title: "Work for trades",
    lead: "NOVA is hiring people for the crew. We need a clean finish and a stage you can hold, not a promise to go faster.",
    conditions: "Conditions",
    openings: "Open roles",
    apply: "Get in touch",
    applyNote: "You’ll pick a call, WhatsApp, Telegram, Viber or email.",
  },
  sr: {
    title: "Posao za majstore",
    lead: "NOVA traži ljude u ekipu. Treba čist rezultat i faza koja se drži, ne obećanje da će biti brzo.",
    conditions: "Uslovi",
    openings: "Otvorena mesta",
    apply: "Kontakt",
    applyNote: "Otvoriće se izbor: poziv, WhatsApp, Telegram, Viber ili mejl.",
  },
} as const;

export const contactCopy = {
  ru: {
    title: "Как связаться",
    lead: "Выберите удобный способ. Если текст заявки уже есть, он подставится в сообщение.",
    button: "Связь",
    phone: "Позвонить",
    whatsapp: "WhatsApp",
    telegram: "Telegram",
    viber: "Viber",
    email: "Почта",
    close: "Закрыть",
  },
  en: {
    title: "How to reach us",
    lead: "Pick a channel. If you already wrote a message, it goes with you.",
    button: "Contact",
    phone: "Call",
    whatsapp: "WhatsApp",
    telegram: "Telegram",
    viber: "Viber",
    email: "Email",
    close: "Close",
  },
  sr: {
    title: "Kako da nas kontaktirate",
    lead: "Izaberite način. Ako je tekst već napisan, ide uz poruku.",
    button: "Kontakt",
    phone: "Poziv",
    whatsapp: "WhatsApp",
    telegram: "Telegram",
    viber: "Viber",
    email: "Mejl",
    close: "Zatvori",
  },
} as const;

export const ui = {
  ru: {
    nav: ["Работы", "Как идём", "Смета", "Результат", "Вакансии", "Вопросы", "Заявка"],
    cities: "Белград · Нови-Сад",
    h1: "Ремонт квартиры без сюрпризов в смете",
    lead: "Бригада NOVA закрывает объект целиком: от демонтажа до плитки и покраски. Все работы считаются за квадратный метр.",
    ctaEstimate: "Посчитать за м²",
    ctaVisit: "Вызвать на замер",
    stats: [
      ["Смета за м²", "цена на каждый вид работ"],
      ["50% / 50%", "предоплата/постоплата по этапам"],
      ["Адекватные цены", "Мы следим за рынком и держим ценник ниже"],
    ],
    onSite: "На объекте",
    onSiteTitle: "Подготовка под чистовую",
    servicesTitle: "Что делаем",
    servicesLead: "Цена каждого вида работ — за м², только работа, без материалов.",
    per: "€/м²",
    processTitle: "Как идём по объекту",
    estimateKicker: "Ориентир",
    estimateTitle: "Смета за квадратный метр",
    estimateLead: "Ставка за м² × площадь. Это разговорная цифра: точную фиксируем после замера.",
    ratesTitle: "Смета по работам",
    ratesLead: "Только работа, материалы отдельно. Нажмите строку — что входит в ставку.",
    colWork: "Работа",
    colOurs: "€/м²",
    ratesFoot: "Строки не складываются: у каждой своя поверхность. Пакет ниже — это уже ставка за м² пола.",
    area: "Площадь, м²",
    labour: "Работы, без материалов",
    total: "Итого за площадь",
    book: "Зафиксировать замер",
    quoteTitle: "Смета по работам",
    quoteLead: "Отметьте работы и впишите их м². Сумма — только труд, от и до.",
    quoteOpen: "Полный расчёт по работам",
    quoteEmpty: "Отметьте работу и укажите площадь",
    quoteMetres: "м²",
    close: "Закрыть",
    fixedTitle: "Замер зафиксирован",
    fixedText: "Осталось заполнить форму, чтобы отправить замер.",
    quoteAttached: "Смета из калькулятора уйдёт вместе с заявкой.",
    workTitle: "Ориентир по уровню отделки",
    workLead: "Как выглядит аккуратная отделка: на что смотреть при приёмке каждого этапа.",
    faqTitle: "Вопросы до замера",
    requestTitle: "Замер в Белграде или Нови-Саде",
    requestLead: "Контакт и пара слов о задаче. Заявка придёт в Telegram, замер бесплатный.",
    contact: "Контакт",
    chPhone: "Телефон",
    chTelegram: "Telegram",
    chViber: "Viber",
    chWhatsapp: "WhatsApp",
    phPhone: "+381 63 000 0000",
    phTelegram: "@username",
    note: "Комментарий",
    notePh: "Площадь, город, что нужно сделать",
    send: "Отправить заявку",
    sending: "Отправляем…",
    sent: "Заявка ушла в Telegram.",
    sendError: "Не отправилось. Напишите @alekseichernovv",
    badContact: "Проверьте контакт",
    footer: "Ремонт квартир · Белград и Нови-Сад",
    mobileEstimate: "Смета",
    mobileRequest: "Заявка",
    menuOpen: "Открыть меню",
    menuClose: "Закрыть меню",
    heroAlt: "Квартира до чистовой отделки, чистый пол у лестницы",
    meta: "Ремонт квартир в Белграде и Нови-Саде — NOVA",
    description:
      "NOVA — ремонт квартир под ключ в Белграде и Нови-Саде: электрика, сантехника, штукатурка, плитка и покраска. Цена за м², оплата 50/50 по этапам, замер бесплатный.",
  },
  en: {
    nav: ["Work", "Process", "Quote", "Results", "Jobs", "FAQ", "Enquiry"],
    cities: "Belgrade · Novi Sad",
    h1: "Apartment renovation with a quote you can read",
    lead: "NOVA takes the whole job: strip-out through tile and paint. Every trade is priced per square metre.",
    ctaEstimate: "Price per m²",
    ctaVisit: "Book a measure",
    stats: [
      ["Quote per m²", "a rate for every trade"],
      ["50% / 50%", "prepay / balance by stage"],
      ["Fair prices", "We watch the market and stay under it"],
    ],
    onSite: "On site",
    onSiteTitle: "Ready for the finish",
    servicesTitle: "What we do",
    servicesLead: "Every trade is priced per m², labour only, materials separate.",
    per: "€/m²",
    processTitle: "How a job runs",
    estimateKicker: "Guide",
    estimateTitle: "A quote per square metre",
    estimateLead: "Rate per m² times the area. A figure to talk from — the contract number comes after we measure.",
    ratesTitle: "Rates by trade",
    ratesLead: "Labour only, materials separate. Tap a row to see what the rate covers.",
    colWork: "Trade",
    colOurs: "€/m²",
    ratesFoot: "Do not add the rows: each one is a different surface. The package below is a rate per m² of floor.",
    area: "Area, m²",
    labour: "Labour, materials excluded",
    total: "Total for this area",
    book: "Book the measure",
    quoteTitle: "Quote by trade",
    quoteLead: "Tick the trades and enter their m². The total is labour only, low to high.",
    quoteOpen: "Full quote by trade",
    quoteEmpty: "Tick a trade and enter the area",
    quoteMetres: "m²",
    close: "Close",
    fixedTitle: "Measure saved",
    fixedText: "Fill in the form to send the measure.",
    quoteAttached: "The calculator quote will go with the enquiry.",
    workTitle: "The level of finish to expect",
    workLead: "What a neat finish looks like: what to check when each stage is handed over.",
    faqTitle: "Before we visit",
    requestTitle: "A measure in Belgrade or Novi Sad",
    requestLead: "A contact and a short note. The enquiry arrives on Telegram. The visit is free.",
    contact: "Contact",
    chPhone: "Phone",
    chTelegram: "Telegram",
    chViber: "Viber",
    chWhatsapp: "WhatsApp",
    phPhone: "+381 63 000 0000",
    phTelegram: "@username",
    note: "Comment",
    notePh: "Area, city, what you need done",
    send: "Send enquiry",
    sending: "Sending…",
    sent: "Sent to Telegram.",
    sendError: "It didn’t send. Message @alekseichernovv",
    badContact: "Check the contact",
    footer: "Apartment renovation · Belgrade and Novi Sad",
    mobileEstimate: "Quote",
    mobileRequest: "Enquiry",
    menuOpen: "Open menu",
    menuClose: "Close menu",
    heroAlt: "Apartment before finishes, clear floor by the stairs",
    meta: "Apartment renovation in Belgrade and Novi Sad — NOVA",
    description:
      "Turnkey apartment renovation in Belgrade and Novi Sad by NOVA: electrics, plumbing, plaster, tile and paint, priced per m². Free site measure, 50/50 per stage.",
  },
  sr: {
    nav: ["Radovi", "Tok", "Predračun", "Rezultat", "Posao", "Pitanja", "Upit"],
    cities: "Beograd · Novi Sad",
    h1: "Renoviranje stana bez iznenađenja u predračunu",
    lead: "Ekipa NOVA zatvara objekat od rušenja do pločica i krečenja. Svi radovi se računaju po kvadratnom metru.",
    ctaEstimate: "Cena po m²",
    ctaVisit: "Zakaži merenje",
    stats: [
      ["Predračun po m²", "cena za svaku vrstu radova"],
      ["50% / 50%", "avans / ostatak po fazama"],
      ["Poštene cene", "Pratimo tržište i držimo cenu ispod"],
    ],
    onSite: "Na objektu",
    onSiteTitle: "Priprema za završnicu",
    servicesTitle: "Šta radimo",
    servicesLead: "Cena svake vrste radova je po m², samo rad, materijal odvojeno.",
    per: "€/m²",
    processTitle: "Kako ide objekat",
    estimateKicker: "Okvir",
    estimateTitle: "Predračun po kvadratu",
    estimateLead: "Cena po m² × površina. Broj za razgovor: tačan iznos fiksiramo posle merenja.",
    ratesTitle: "Predračun po radovima",
    ratesLead: "Samo rad, materijal odvojeno. Dodirnite red — šta ulazi u cenu.",
    colWork: "Rad",
    colOurs: "€/m²",
    ratesFoot: "Redove ne sabirajte: svaki je druga površina. Paket ispod je cena po m² poda.",
    area: "Površina, m²",
    labour: "Radovi, bez materijala",
    total: "Zbir za ovu površinu",
    book: "Zakaži merenje",
    quoteTitle: "Predračun po radovima",
    quoteLead: "Označite radove i upišite njihove m². Zbir je samo rad, od–do.",
    quoteOpen: "Pun obračun po radovima",
    quoteEmpty: "Označite rad i upišite površinu",
    quoteMetres: "m²",
    close: "Zatvori",
    fixedTitle: "Merenje je sačuvano",
    fixedText: "Ostalo je da popunite formu i pošaljete merenje.",
    quoteAttached: "Predračun iz kalkulatora ide uz upit.",
    workTitle: "Orijentir za nivo završnice",
    workLead: "Kako izgleda uredna završnica: na šta da gledate pri prijemu svake faze.",
    faqTitle: "Pre dolaska",
    requestTitle: "Merenje u Beogradu ili Novom Sadu",
    requestLead: "Kontakt i par reči o zadatku. Upit stiže na Telegram, merenje je besplatno.",
    contact: "Kontakt",
    chPhone: "Telefon",
    chTelegram: "Telegram",
    chViber: "Viber",
    chWhatsapp: "WhatsApp",
    phPhone: "+381 63 000 0000",
    phTelegram: "@username",
    note: "Komentar",
    notePh: "Površina, grad, šta treba uraditi",
    send: "Pošalji upit",
    sending: "Šaljemo…",
    sent: "Upit je otišao na Telegram.",
    sendError: "Nije poslato. Pišite @alekseichernovv",
    badContact: "Proverite kontakt",
    footer: "Renoviranje stanova · Beograd i Novi Sad",
    mobileEstimate: "Cena",
    mobileRequest: "Upit",
    menuOpen: "Otvori meni",
    menuClose: "Zatvori meni",
    heroAlt: "Stan pre završnice, čist pod pored stepenica",
    meta: "Renoviranje stanova u Beogradu i Novom Sadu — NOVA",
    description:
      "NOVA — renoviranje stanova ključ u ruke u Beogradu i Novom Sadu: elektrika, vodovod, malter, pločice, krečenje. Cena po m², plaćanje 50/50, merenje besplatno.",
  },
} as const;
