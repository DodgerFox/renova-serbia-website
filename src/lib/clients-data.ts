import { createServerFn } from "@tanstack/react-start";
import { getRequestUrl } from "@tanstack/react-start/server";
import type { Lang } from "@/data/site";
import type { ClientsHeadData, ClientsPage } from "@/data/clients-seo";

function readInput(input: unknown) {
  const raw = (input && typeof input === "object" ? input : {}) as Record<string, unknown>;
  const lang: Lang = raw.lang === "en" || raw.lang === "sr" ? raw.lang : "ru";
  const page: ClientsPage = raw.page === "light" || raw.page === "estimate" ? raw.page : "index";
  return { lang, page };
}

/** Head data for the /clients pages. The landing copy is read here so the shared browser bundle does not carry it. */
export const getClientsHead = createServerFn({ method: "GET" })
  .validator(readInput)
  .handler(async ({ data }): Promise<ClientsHeadData> => {
    const { clientsCopy, estimateCopy, lightCopy } = await import("@/data/clients");
    const origin = new URL(getRequestUrl()).origin;
    // Search snippets cut at ~160 chars, so the landings get a short description instead of the long visible lead.
    const seoDescription: Record<"light" | "estimate", Record<Lang, string>> = {
      light: {
        ru: "EPS попросил поднять тариф на свет на 21,8%. Уплотнение окон и таймеры на ТА-печь и бойлер за 1–2 дня, инвертор вместо обогревателя. Белград и Нови-Сад.",
        en: "EPS asked for a 21.8% household power price rise. Window sealing and heater or boiler timers in 1–2 days, inverter AC instead of a heater. Belgrade, Novi Sad.",
        sr: "EPS je tražio rast tarife za struju od 21,8%. Zaptivanje prozora i tajmeri za TA peć i bojler za 1–2 dana, inverter klima umesto grejalice. Beograd i Novi Sad.",
      },
      estimate: {
        ru: "Бесплатная смета ремонта для агентств недвижимости: три варианта — косметика, средний, под ключ — к объявлению о продаже квартиры старого фонда. Белград, Нови-Сад.",
        en: "A free renovation quote for estate agencies in three versions — cosmetic, mid, turnkey — to attach to the sale listing of an older flat. Belgrade and Novi Sad.",
        sr: "Besplatan predračun renoviranja za agencije: tri varijante — kozmetika, srednji, ključ u ruke — uz oglas za prodaju stana u starogradnji. Beograd i Novi Sad.",
      },
    };
    if (data.page === "light") {
      const copy = lightCopy[data.lang];
      return {
        origin,
        title: copy.h1,
        description: seoDescription.light[data.lang],
        faq: copy.faq.map(([q, a]) => [q, a]),
      };
    }
    if (data.page === "estimate") {
      const copy = estimateCopy[data.lang];
      return {
        origin,
        title: copy.h1,
        description: seoDescription.estimate[data.lang],
        faq: copy.faq.map(([q, a]) => [q, a]),
      };
    }
    // The index lists the calculators, the Pinterest landing and the referral program; the old description (87–102 chars) named only the calculators.
    const indexDescription: Record<Lang, string> = {
      ru: "Калькулятор счёта за свет, смета ремонта к объявлению о продаже, ремонт как в Pinterest и реферальная программа: 5% за клиента. Белград и Нови-Сад.",
      en: "Electricity bill calculator, renovation estimate for a sale listing, renovation like on Pinterest and a referral program: 5% per client. Belgrade, Novi Sad.",
      sr: "Kalkulator računa za struju, predračun renoviranja za oglas, renoviranje kao na Pinterestu i referalni program: 5% za klijenta. Beograd i Novi Sad.",
    };
    const copy = clientsCopy[data.lang];
    return { origin, title: copy.title, description: indexDescription[data.lang], faq: [] };
  });
