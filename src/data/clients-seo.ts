import type { Lang } from "@/data/site";
import { clientsCopy, clientsPath, estimatePath, lightPath } from "@/data/clients-paths";

const langs = ["ru", "en", "sr"] as const;
const homeOf: Record<Lang, string> = { ru: "/", en: "/en", sr: "/sr" };
const homeName: Record<Lang, string> = { ru: "Главная", en: "Home", sr: "Početna" };
const localeOf: Record<Lang, string> = { ru: "ru_RU", en: "en_GB", sr: "sr_RS" };

export type ClientsPage = "index" | "light" | "estimate";

/** Comes from getClientsHead (src/lib/clients-data.ts), so route heads do not import the landing copy. */
export type ClientsHeadData = { origin: string; title: string; description: string; faq: [string, string][] };

const pathOf: Record<ClientsPage, (lang: Lang) => string> = {
  index: clientsPath,
  light: lightPath,
  estimate: estimatePath,
};

/** Head for the /clients pages: same title/description as before plus canonical, hreflang, share tags and JSON-LD. */
export function clientsHead(lang: Lang, page: ClientsPage, copy: ClientsHeadData | undefined) {
  if (!copy) return { meta: [] };
  const { origin } = copy;
  const abs = (path: string) => (origin ? `${origin}${path}` : path);
  const url = abs(pathOf[page](lang));
  const image = abs("/og-nova.jpg");
  const title = `${copy.title} — NOVA`;

  const crumbs: [string, string][] = [
    [homeName[lang], homeOf[lang]],
    [clientsCopy[lang].nav, clientsPath(lang)],
  ];
  if (page !== "index") crumbs.push([copy.title, pathOf[page](lang)]);

  const graph: Record<string, unknown>[] = [
    {
      "@type": "BreadcrumbList",
      itemListElement: crumbs.map(([name, path], index) => ({
        "@type": "ListItem",
        position: index + 1,
        name,
        item: abs(path),
      })),
    },
  ];
  if (copy.faq.length) {
    graph.push({
      "@type": "FAQPage",
      mainEntity: copy.faq.map(([q, a]) => ({
        "@type": "Question",
        name: q,
        acceptedAnswer: { "@type": "Answer", text: a },
      })),
    });
  }

  return {
    meta: [
      { title },
      { name: "description", content: copy.description },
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
      ...langs.map((code) => ({ rel: "alternate", hrefLang: code, href: abs(pathOf[page](code)) })),
      { rel: "alternate", hrefLang: "x-default", href: abs(pathOf[page]("ru")) },
    ],
    scripts: [{ type: "application/ld+json", children: JSON.stringify({ "@context": "https://schema.org", "@graph": graph }) }],
  };
}
