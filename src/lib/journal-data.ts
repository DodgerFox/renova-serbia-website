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

/** One article plus the others in its category; `article: null` when the slug is unknown. */
export const getJournalArticle = createServerFn({ method: "GET" })
  .validator(readArticleInput)
  .handler(async ({ data }) => {
    const { articlesIn, articleCardView, articleView, getArticle } = await import("@/data/articles");
    const article = getArticle(data.slug);
    return {
      origin: origin(),
      article: article ? articleView(article, data.lang) : null,
      related: article
        ? articlesIn(article.category)
            .filter((item) => item.slug !== article.slug)
            .map((item) => articleCardView(item, data.lang))
        : [],
    };
  });
