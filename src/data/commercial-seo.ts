import { EMAIL, PHONE_DISPLAY, TELEGRAM_URL, type Lang } from "@/data/site";
import { landings, commercialUi } from "@/data/commercial";
import { commercialPath, type LandingId } from "@/data/commercial-paths";

const langs = ["ru", "en", "sr"] as const;
const homeOf: Record<Lang, string> = { ru: "/", en: "/en", sr: "/sr" };
const localeOf: Record<Lang, string> = { ru: "ru_RU", en: "en_GB", sr: "sr_RS" };

export function commercialHead(lang: Lang, origin: string, id: LandingId) {
  const copy = landings[id][lang];
  const abs = (path: string) => (origin ? `${origin}${path}` : path);
  const url = abs(commercialPath(lang, id));
  const image = abs("/og-nova.jpg");
  const title = `${copy.meta} | NOVA`;
  const keywords: Record<Lang, string> = {
    ru: "NOVA, ремонт коммерческих помещений Белград, ремонт кафе, ремонт магазина, ремонт салона, ремонт офиса, Нови-Сад",
    en: "NOVA, commercial renovation Belgrade, shop fit-out, salon fit-out, clinic fit-out, office fit-out, Novi Sad",
    sr: "NOVA, renoviranje lokala Beograd, adaptacija prodavnice, renoviranje salona, renoviranje ordinacije, Novi Sad",
  };
  return {
    meta: [
      { title },
      { name: "description", content: copy.description },
      { name: "keywords", content: keywords[lang] },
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
      ...langs.map((code) => ({ rel: "alternate", hrefLang: code, href: abs(commercialPath(code, id)) })),
      { rel: "alternate", hrefLang: "x-default", href: abs(commercialPath("ru", id)) },
    ],
    scripts: [{ type: "application/ld+json", children: JSON.stringify(jsonLd(lang, id, abs, url)) }],
  };
}

export const heroSizes = "(min-width: 1152px) 536px, (min-width: 1024px) 46vw, calc(100vw - 40px)";

/** `/photos/x.webp` ships with `x-640.webp`, `x-768.webp` and `x-960.webp` downscales. 768w fits DPR-2 phones (~335–390 px slots) without falling through to 960w. */
export function srcSet(src: string) {
  const base = src.replace(/\.webp$/, "");
  return `${base}-640.webp 640w, ${base}-768.webp 768w, ${base}-960.webp 960w, ${src} 1280w`;
}

function jsonLd(lang: Lang, id: LandingId, abs: (path: string) => string, url: string) {
  const copy = landings[id][lang];
  const ui = commercialUi[lang];
  const crumbs: [string, string][] = [[ui.home, homeOf[lang]], [ui.hub, commercialPath(lang)]];
  if (id !== "hub") crumbs.push([copy.nav, commercialPath(lang, id)]);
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
        areaServed: [
          { "@type": "City", name: "Belgrade" },
          { "@type": "City", name: "Novi Sad" },
        ],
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
        itemListElement: crumbs.map(([name, path], index) => ({
          "@type": "ListItem",
          position: index + 1,
          name,
          item: abs(path),
        })),
      },
    ],
  };
}
