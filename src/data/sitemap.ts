// Server-only: reads the full article list (see src/data/articles.ts).
import { getArticlePath, articles, articlesPath, categories, categoryPath } from "@/data/articles";
import { clientsPath, estimatePath, lightPath, pinterestPath, referralPath } from "@/data/clients-paths";
import { commercialKinds, commercialPath } from "@/data/commercial-paths";
import { serviceIds, servicePath, servicesHubPath } from "@/data/service-paths";
import type { Lang } from "@/data/site";

const paths: Record<Lang, string> = { ru: "/", en: "/en", sr: "/sr" };

export function sitemapXml(origin: string) {
  const entries: { path: string; alternates: Record<Lang, string>; priority: string; lastmod?: string }[] = [];
  // Article dates are YYYY-MM-DD; the newest one is the last change of the article index and of its category.
  const newest = (dates: string[]) => dates.reduce<string | undefined>((max, date) => (!max || date > max ? date : max), undefined);
  for (const lang of ["ru", "en", "sr"] as const) {
    entries.push({
      path: paths[lang],
      alternates: { ru: "/", en: "/en", sr: "/sr" },
      priority: lang === "ru" ? "1.0" : "0.8",
    });
  }
  const journal = (pathOf: (lang: Lang) => string, priority: string, lastmod?: string) => {
    for (const lang of ["ru", "en", "sr"] as const) {
      entries.push({
        path: pathOf(lang),
        alternates: { ru: pathOf("ru"), en: pathOf("en"), sr: pathOf("sr") },
        priority,
        lastmod,
      });
    }
  };
  journal(articlesPath, "0.8", newest(articles.map((article) => article.updated)));
  journal((lang) => commercialPath(lang), "0.8");
  for (const kind of commercialKinds) {
    journal((lang) => commercialPath(lang, kind), "0.8");
  }
  journal(servicesHubPath, "0.8");
  for (const id of serviceIds) {
    journal((lang) => servicePath(lang, id), "0.9");
  }
  journal(clientsPath, "0.7");
  journal(pinterestPath, "0.8");
  journal(referralPath, "0.7");
  journal(lightPath, "0.7");
  journal(estimatePath, "0.7");
  for (const category of categories) {
    journal(
      (lang) => categoryPath(lang, category.id),
      "0.6",
      newest(articles.filter((article) => article.category === category.id).map((article) => article.updated)),
    );
  }
  for (const article of articles) {
    journal((lang) => getArticlePath(article, lang), "0.7", article.updated);
  }
  const urls = entries
    .map((entry) => {
      const alternates = (["ru", "en", "sr"] as const)
        .map((code) => `    <xhtml:link rel="alternate" hreflang="${code}" href="${origin}${entry.alternates[code]}"/>`)
        .join("\n");
      const lastmod = entry.lastmod && /^\d{4}-\d{2}-\d{2}$/.test(entry.lastmod) ? `    <lastmod>${entry.lastmod}</lastmod>\n` : "";
      return `  <url>\n    <loc>${origin}${entry.path}</loc>\n${alternates}\n    <xhtml:link rel="alternate" hreflang="x-default" href="${origin}${entry.alternates.ru}"/>\n${lastmod}    <changefreq>weekly</changefreq>\n    <priority>${entry.priority}</priority>\n  </url>`;
    })
    .join("\n");
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${urls}\n</urlset>\n`;
}
