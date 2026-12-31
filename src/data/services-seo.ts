import type { Lang } from "@/data/site";
import { EMAIL, PHONE_DISPLAY, TELEGRAM_URL } from "@/data/site-shared";
import { serviceUi, services } from "@/data/services";
import { servicePath, servicesHubPath, servicesLabel, type ServiceId } from "@/data/service-paths";

const langs = ["ru", "en", "sr"] as const;
const homeOf: Record<Lang, string> = { ru: "/", en: "/en", sr: "/sr" };
const localeOf: Record<Lang, string> = { ru: "ru_RU", en: "en_GB", sr: "sr_RS" };

const keywords: Record<ServiceId, Record<Lang, string>> = {
  "bathroom-belgrade": {
    ru: "ремонт ванной в Белграде, ремонт ванной под ключ, ремонт санузла Белград, цена ремонта ванной, NOVA",
    en: "bathroom renovation Belgrade, bathroom remodel Belgrade, bathroom renovation cost Serbia, NOVA",
    sr: "renoviranje kupatila Beograd, adaptacija kupatila, cena renoviranja kupatila, NOVA",
  },
  "apartment-novi-sad": {
    ru: "ремонт квартиры в Нови-Саде, ремонт квартиры под ключ Нови-Сад, цена ремонта квартиры, NOVA",
    en: "apartment renovation Novi Sad, flat renovation Novi Sad, turnkey renovation Serbia, NOVA",
    sr: "renoviranje stana Novi Sad, adaptacija stana Novi Sad, renoviranje ključ u ruke, NOVA",
  },
  "tiling-belgrade": {
    ru: "укладка плитки в Белграде, плиточник Белград, цена укладки плитки за м², NOVA",
    en: "tiling Belgrade, tiler Belgrade, tile installation price per m2, NOVA",
    sr: "postavljanje pločica Beograd, keramičar Beograd, keramičar cena po m2, NOVA",
  },
  "painting-belgrade": {
    ru: "покраска стен в Белграде, шпаклёвка стен Белград, малярные работы Белград, NOVA",
    en: "painting and plastering Belgrade, wall painting Belgrade, painter Belgrade, NOVA",
    sr: "gletovanje i krečenje Beograd, molerski radovi Beograd, krečenje stana cena, NOVA",
  },
  "electrical-belgrade": {
    ru: "электрика в квартире Белград, замена проводки Белград, электрик Белград, NOVA",
    en: "electrical rewiring Belgrade, electrician Belgrade, flat rewiring Serbia, NOVA",
    sr: "elektroinstalacije stan Beograd, električar Beograd, zamena električnih instalacija, NOVA",
  },
  "kitchen-belgrade": {
    ru: "ремонт кухни в Белграде, цена ремонта кухни, NOVA",
    en: "kitchen renovation Belgrade, kitchen remodel Belgrade, NOVA",
    sr: "renoviranje kuhinje Beograd, renoviranje kuhinje cena, NOVA",
  },
  "cosmetic-belgrade": {
    ru: "косметический ремонт квартиры в Белграде, косметический ремонт цена, NOVA",
    en: "cosmetic renovation Belgrade, flat refresh Belgrade, NOVA",
    sr: "kozmetičko renoviranje stana Beograd, osvežavanje stana Beograd, NOVA",
  },
  "plumbing-belgrade": {
    ru: "сантехника в квартире Белград, замена труб Белград, сантехник Белград, NOVA",
    en: "plumbing renovation Belgrade, plumber Belgrade, pipe replacement Belgrade, NOVA",
    sr: "vodoinstalater Beograd, vodoinstalaterski radovi, zamena cevi u stanu, NOVA",
  },
  "drywall-belgrade": {
    ru: "гипсокартон Белград, потолки в Белграде, натяжной потолок Белград, NOVA",
    en: "drywall and ceilings Belgrade, plasterboard ceiling Belgrade, stretch ceiling, NOVA",
    sr: "gipsarski radovi Beograd, gipsani radovi Beograd, spušteni plafoni Beograd, NOVA",
  },
  "plastering-screed-belgrade": {
    ru: "штукатурка стен Белград, стяжка пола в Белграде, выравнивание стен, NOVA",
    en: "plastering and floor screed Belgrade, wall plastering Belgrade, screed price, NOVA",
    sr: "malterisanje i košuljica Beograd, malterisanje Beograd, košuljica cena po m2, NOVA",
  },
  "demolition-belgrade": {
    ru: "демонтаж перед ремонтом в Белграде, снос перегородок Белград, вывоз мусора, NOVA",
    en: "strip-out and demolition Belgrade, demolition Belgrade, debris removal, NOVA",
    sr: "rušenje i demontaža Beograd, rušenje pregrada, odvoz šuta, NOVA",
  },
  "bathroom-novi-sad": {
    ru: "ремонт ванной в Нови-Саде, ремонт санузла Нови-Сад, цена ремонта ванной, NOVA",
    en: "bathroom renovation Novi Sad, bathroom remodel Novi Sad, NOVA",
    sr: "renoviranje kupatila Novi Sad, adaptacija kupatila Novi Sad, cena renoviranja kupatila, NOVA",
  },
};

const cityOf: Record<ServiceId, string> = {
  "bathroom-belgrade": "Belgrade",
  "apartment-novi-sad": "Novi Sad",
  "tiling-belgrade": "Belgrade",
  "painting-belgrade": "Belgrade",
  "electrical-belgrade": "Belgrade",
  "kitchen-belgrade": "Belgrade",
  "cosmetic-belgrade": "Belgrade",
  "plumbing-belgrade": "Belgrade",
  "drywall-belgrade": "Belgrade",
  "plastering-screed-belgrade": "Belgrade",
  "demolition-belgrade": "Belgrade",
  "bathroom-novi-sad": "Novi Sad",
};

export function serviceHead(lang: Lang, origin: string, id: ServiceId) {
  const copy = services[id][lang];
  const abs = (path: string) => (origin ? `${origin}${path}` : path);
  const url = abs(servicePath(lang, id));
  const image = abs("/og-nova.jpg");
  const title = `${copy.meta} | NOVA`;
  return {
    meta: [
      { title },
      { name: "description", content: copy.description },
      { name: "keywords", content: keywords[id][lang] },
      { name: "robots", content: "index, follow, max-image-preview:large, max-snippet:-1" },
      { name: "author", content: "NOVA" },
      { name: "geo.region", content: "RS" },
      { name: "geo.placename", content: cityOf[id] },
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
      ...langs.map((code) => ({ rel: "alternate", hrefLang: code, href: abs(servicePath(code, id)) })),
      { rel: "alternate", hrefLang: "x-default", href: abs(servicePath("ru", id)) },
    ],
    scripts: [{ type: "application/ld+json", children: JSON.stringify(jsonLd(lang, id, abs, url)) }],
  };
}

function jsonLd(lang: Lang, id: ServiceId, abs: (path: string) => string, url: string) {
  const copy = services[id][lang];
  const ui = serviceUi[lang];
  const city = { "@type": "City", name: cityOf[id] };
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        "@id": `${url}#service`,
        name: copy.serviceName,
        serviceType: copy.serviceType,
        description: copy.description,
        url,
        inLanguage: lang,
        areaServed: city,
        provider: {
          "@type": "HomeAndConstructionBusiness",
          name: "NOVA",
          url: abs(homeOf[lang]),
          image: abs("/og-nova.jpg"),
          telephone: PHONE_DISPLAY,
          email: EMAIL,
          sameAs: [TELEGRAM_URL],
          address: { "@type": "PostalAddress", addressCountry: "RS" },
          areaServed: [
            { "@type": "City", name: "Belgrade" },
            { "@type": "City", name: "Novi Sad" },
          ],
        },
      },
      {
        "@type": "FAQPage",
        mainEntity: copy.faq.map(([q, a]) => ({
          "@type": "Question",
          name: q,
          acceptedAnswer: { "@type": "Answer", text: a },
        })),
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          [ui.home, homeOf[lang]],
          [servicesLabel[lang], servicesHubPath(lang)],
          [copy.serviceName, servicePath(lang, id)],
        ].map(([name, path], index) => ({
          "@type": "ListItem",
          position: index + 1,
          name,
          item: abs(path),
        })),
      },
    ],
  };
}
