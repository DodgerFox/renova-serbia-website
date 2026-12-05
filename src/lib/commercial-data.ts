import { createServerFn } from "@tanstack/react-start";
import { getRequestUrl } from "@tanstack/react-start/server";
import type { Lang } from "@/data/site";

function readInput(input: unknown) {
  const raw = (input && typeof input === "object" ? input : {}) as Record<string, unknown>;
  const lang: Lang = raw.lang === "en" || raw.lang === "sr" ? raw.lang : "ru";
  const slugs = Array.isArray(raw.slugs) ? raw.slugs.filter((item): item is string => typeof item === "string").slice(0, 8) : [];
  return { lang, slugs };
}

/** Origin for canonical URLs plus the cards of the journal articles a landing links to (the archive stays on the server). */
export const getCommercialData = createServerFn({ method: "GET" })
  .validator(readInput)
  .handler(async ({ data }) => {
    const { articleCardView, getArticle } = await import("@/data/articles");
    const cards = data.slugs.flatMap((slug) => {
      const article = getArticle(slug);
      return article ? [articleCardView(article, data.lang)] : [];
    });
    return { origin: new URL(getRequestUrl()).origin, cards };
  });
