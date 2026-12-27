import { createServerFn } from "@tanstack/react-start";
import { getRequestUrl } from "@tanstack/react-start/server";
import type { Lang } from "@/data/site";

// The article archive is large and grows every day, so it is read only here,
// on the server. Pages get just the one language and the fields they render.

function readLang(input: unknown): Lang {
  return input === "en" || input === "sr" ? input : "ru";
}

function readArticleInput(input: unknown) {
  const raw = (input && typeof input === "object" ? input : {}) as Record<string, unknown>;
  return { lang: readLang(raw.lang), slug: typeof raw.slug === "string" ? raw.slug : "" };
}

function readCategoryInput(input: unknown) {
  const raw = (input && typeof input === "object" ? input : {}) as Record<string, unknown>;
  return { lang: readLang(raw.lang), id: typeof raw.id === "string" ? raw.id : "" };
}

function origin() {
  return new URL(getRequestUrl()).origin;
}

/** Latest three articles for the home page teaser. */
export const getHomeJournal = createServerFn({ method: "GET" })
  .validator(readLang)
  .handler(async ({ data: lang }) => {
    const { articles, articleCardView } = await import("@/data/articles");
    return { origin: origin(), latest: articles.slice(0, 3).map((item) => articleCardView(item, lang)) };
  });

/** All articles for the journal index. */
export const getJournalIndex = createServerFn({ method: "GET" })
  .validator(readLang)
  .handler(async ({ data: lang }) => {
    const { articles, articleCardView } = await import("@/data/articles");
    return { origin: origin(), list: articles.map((item) => articleCardView(item, lang)) };
  });

/** Articles in one category; `found: false` when the category does not exist. */
export const getJournalCategory = createServerFn({ method: "GET" })
  .validator(readCategoryInput)
  .handler(async ({ data }) => {
    const { articlesIn, articleCardView, getCategory } = await import("@/data/articles");
    const { categorySeo } = await import("@/data/category-seo");
    const category = getCategory(data.id);
    return {
      origin: origin(),
      found: Boolean(category),
      seo: category ? { title: categorySeo[category.id].title[data.lang], description: categorySeo[category.id].description[data.lang] } : null,
      list: category ? articlesIn(category.id).map((item) => articleCardView(item, data.lang)) : [],
    };
  });

// Slug words that say nothing about the topic (most slugs contain them).
const slugStop = new Set(["remont", "remonta", "kvartiry", "kvartire", "kvartiru", "kvartira", "dlya", "chto", "beograd", "belgrade", "serbii"]);

function slugWords(slug: string) {
  return new Set(slug.split("-").filter((word) => word.length > 3 && !slugStop.has(word)));
}

/**
 * Up to four related articles, deterministic: same category first (+2), then shared slug words,
 * newest first, slug as the last tie-break. Never the current article.
 */
// Overview guides whose slug shares no words with the newer price article on the same job.
const relatedPins: Record<string, string> = {
  "potolok-v-kvartire": "cena-gipsokartona-i-spushchennogo-potolka",
  "kakoj-pol-vybrat-v-kvartiru": "cena-ukladki-laminata-i-parketa",
  // The laminate/parquet price guide points back to the flooring choice guide, and the leak-protection
  // guide to the boiler guide (engineering guides that otherwise get no related-card links).
  "cena-ukladki-laminata-i-parketa": "kakoj-pol-vybrat-v-kvartiru",
  "zashchita-ot-protechek-v-kvartire": "bojler-v-kvartire",
  // The window replacement guide and the PVC window price article link to each other
  // (different categories, no window service page).
  "zamena-okon-v-kvartire": "cena-zameny-okon-pvc-v-belgrade",
  "cena-zameny-okon-pvc-v-belgrade": "zamena-okon-v-kvartire",
};

function pickRelated<T extends { slug: string; category: string; updated: string }>(current: T, all: T[], limit = 4) {
  const own = slugWords(current.slug);
  const pinned = relatedPins[current.slug];
  const related = all
    .filter((item) => item.slug !== current.slug)
    .map((item) => {
      let score = item.category === current.category ? 2 : 0;
      for (const word of slugWords(item.slug)) if (own.has(word)) score += 1;
      if (pinned && item.slug === pinned) score += 10;
      return { item, score };
    })
    .sort((a, b) => b.score - a.score || b.item.updated.localeCompare(a.item.updated) || a.item.slug.localeCompare(b.item.slug))
    .slice(0, limit)
    .map(({ item }) => item);
  // The newest-first tie-break means older guides in a large category never appear in anyone's
  // related cards. Add up to two same-category neighbours (next older, next newer, by updated date)
  // that are not already listed, so every article gets related-card links without dropping any.
  const chosen = new Set([current.slug, ...related.map((item) => item.slug)]);
  const peers = all
    .filter((item) => item.category === current.category)
    .sort((a, b) => b.updated.localeCompare(a.updated) || a.slug.localeCompare(b.slug));
  const index = peers.findIndex((item) => item.slug === current.slug);
  let added = 0;
  for (let k = 1; index >= 0 && k < peers.length && added < 2; k++) {
    for (const step of [k, -k]) {
      const item = peers[(index + step + peers.length) % peers.length];
      if (added < 2 && !chosen.has(item.slug)) {
        related.push(item);
        chosen.add(item.slug);
        added++;
      }
    }
  }
  return related;
}

/** One article plus up to four related ones and up to two same-category neighbours; article: null when the slug is unknown or belongs to another language (then redirect is set). */
export const getJournalArticle = createServerFn({ method: "GET" })
  .validator(readArticleInput)
  .handler(async ({ data }) => {
    const { articles, articleCardView, articleView, findArticleBySlug, getArticlePath } = await import("@/data/articles");
    const found = findArticleBySlug(data.slug, data.lang);
    const article = found?.canonical ? found.article : undefined;
    return {
      origin: origin(),
      redirect: found && !found.canonical ? getArticlePath(found.article, data.lang) : null,
      article: article ? articleView(article, data.lang) : null,
      related: article ? pickRelated(article, articles).map((item) => articleCardView(item, data.lang)) : [],
    };
  });
