import type { Lang } from "@/data/site";
import { serviceIds, serviceNav, servicePath, servicesHubPath, servicesLabel } from "@/data/service-paths";

const langs = ["ru", "en", "sr"] as const;
const homeOf: Record<Lang, string> = { ru: "/", en: "/en", sr: "/sr" };
const localeOf: Record<Lang, string> = { ru: "ru_RU", en: "en_GB", sr: "sr_RS" };

export const servicesHubCopy: Record<Lang, { meta: string; description: string; kicker: string; h1: string; lead: string; open: string; priceNote: string; ctaTitle: string; ctaText: string; ctaCalc: string; ctaRequest: string }> = {
  ru: {
    meta: "Услуги по ремонту квартир в Белграде и Нови-Саде",
    description: "Услуги NOVA по ремонту в Белграде и Нови-Саде: ванная, квартира, плитка, покраска, электрика, кухня, сантехника, гипсокартон, стяжка, демонтаж. Цены за м².",
    kicker: "NOVA · Белград и Нови-Сад",
    h1: "Услуги по ремонту",
    lead: "Отдельные виды работ и ремонт целиком. Везде указана цена работы за м², материалы отдельно. Точную сумму фиксируем после бесплатного замера.",
    open: "Подробнее",
    priceNote: "Цены — только работа, рыночный ориентир по ставкам NOVA.",
    ctaTitle: "Не знаете, с чего начать?",
    ctaText: "Прикиньте бюджет в калькуляторе или оставьте заявку: приедем на бесплатный замер и составим смету по строкам.",
    ctaCalc: "Рассчитать стоимость",
    ctaRequest: "Заказать замер",
  },
  en: {
    meta: "Renovation services in Belgrade and Novi Sad",
    description: "NOVA renovation services in Belgrade and Novi Sad: bathrooms, flats, tiling, painting, electrics, kitchens, plumbing, drywall, screed, strip-out. Per m².",
    kicker: "NOVA · Belgrade and Novi Sad",
    h1: "Renovation services",
    lead: "Single trades and full renovations. Every price is labour per m², materials separate. The exact figure is fixed after a free site visit.",
    open: "Learn more",
    priceNote: "Prices are labour only, a market guide based on NOVA rates.",
    ctaTitle: "Not sure where to start?",
    ctaText: "Get a budget in the calculator or send a request: we come for a free site visit and prepare a quote by line.",
    ctaCalc: "Estimate the cost",
    ctaRequest: "Book a site visit",
  },
  sr: {
    meta: "Usluge renoviranja u Beogradu i Novom Sadu",
    description: "NOVA usluge renoviranja u Beogradu i Novom Sadu: kupatilo, stan, pločice, gletovanje, krečenje, elektrika, kuhinja, vodovod, gips, košuljica, rušenje. Po m².",
    kicker: "NOVA · Beograd i Novi Sad",
    h1: "Usluge renoviranja",
    lead: "Pojedinačni radovi i kompletno renoviranje. Svuda je navedena cena rada po m², materijal posebno. Tačan iznos utvrđujemo posle besplatnog merenja.",
    open: "Detaljnije",
    priceNote: "Cene su samo rad, tržišni orijentir po cenama NOVA.",
    ctaTitle: "Ne znate odakle da počnete?",
    ctaText: "Procenite budžet u kalkulatoru ili pošaljite zahtev: dolazimo na besplatno merenje i pravimo predračun po stavkama.",
    ctaCalc: "Izračunaj cenu",
    ctaRequest: "Zakaži merenje",
  },
};

export function servicesHubHead(lang: Lang, origin: string) {
  const copy = servicesHubCopy[lang];
  const abs = (path: string) => (origin ? `${origin}${path}` : path);
  const url = abs(servicesHubPath(lang));
  const image = abs("/og-nova.jpg");
  const title = `${copy.meta} | NOVA`;
  const home = { ru: "Главная", en: "Home", sr: "Početna" }[lang];
  return {
    meta: [
      { title },
      { name: "description", content: copy.description },
      { name: "robots", content: "index, follow, max-image-preview:large, max-snippet:-1" },
      { name: "author", content: "NOVA" },
      { name: "geo.region", content: "RS" },
      { name: "geo.placename", content: "Belgrade, Novi Sad" },
      { property: "og:type", content: "website" },
      { property: "og:title", content: title },
      { property: "og:description", content: copy.description },
      { property: "og:url", content: url },
      { property: "og:image", content: image },
      { property: "og:image:width", content: "1200" },
      { property: "og:image:height", content: "630" },
      { property: "og:locale", content: localeOf[lang] },
      { property: "og:site_name", content: "NOVA" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: title },
      { name: "twitter:description", content: copy.description },
      { name: "twitter:image", content: image },
    ],
    links: [
      { rel: "canonical", href: url },
      ...langs.map((code) => ({ rel: "alternate", hrefLang: code, href: abs(servicesHubPath(code)) })),
      { rel: "alternate", hrefLang: "x-default", href: abs(servicesHubPath("ru")) },
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "CollectionPage",
              "@id": url,
              name: copy.h1,
              description: copy.description,
              url,
              inLanguage: lang,
              mainEntity: { "@id": `${url}#services` },
            },
            {
              "@type": "ItemList",
              "@id": `${url}#services`,
              numberOfItems: serviceIds.length,
              itemListElement: serviceIds.map((id, index) => ({
                "@type": "ListItem",
                position: index + 1,
                name: serviceNav[id][lang],
                url: abs(servicePath(lang, id)),
              })),
            },
            {
              "@type": "BreadcrumbList",
              itemListElement: [
                [home, homeOf[lang]],
                [servicesLabel[lang], servicesHubPath(lang)],
              ].map(([name, path], index) => ({ "@type": "ListItem", position: index + 1, name, item: abs(path) })),
            },
          ],
        }),
      },
    ],
  };
}
