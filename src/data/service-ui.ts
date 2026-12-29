import type { Lang } from "@/data/site";

type Pair = readonly [string, string];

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

