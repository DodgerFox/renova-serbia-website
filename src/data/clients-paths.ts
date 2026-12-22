import type { Lang } from "@/data/site";

// Small on purpose: imported by the home page header/menu. The landing copy stays in clients.ts.
export const clientsPath = (lang: Lang) => (lang === "ru" ? "/clients" : `/${lang}/clients`);
export const lightPath = (lang: Lang) => `${clientsPath(lang)}/light`;
export const estimatePath = (lang: Lang) => `${clientsPath(lang)}/estimate`;
export const pinterestPath = (lang: Lang) => (lang === "ru" ? "/pinterest" : `/${lang}/pinterest`);
export const referralPath = (lang: Lang) => (lang === "ru" ? "/referral" : `/${lang}/referral`);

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
