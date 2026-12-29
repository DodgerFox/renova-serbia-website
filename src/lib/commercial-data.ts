import { createServerFn } from "@tanstack/react-start";
import { getRequestUrl } from "@tanstack/react-start/server";
import type { Lang } from "@/data/site";
import { commercialKinds, isCommercialKind, type CommercialKind, type LandingId } from "@/data/commercial-paths";

function readInput(input: unknown) {
  const raw = (input && typeof input === "object" ? input : {}) as Record<string, unknown>;
  const lang: Lang = raw.lang === "en" || raw.lang === "sr" ? raw.lang : "ru";
  const id: LandingId = typeof raw.id === "string" && isCommercialKind(raw.id) ? raw.id : "hub";
  return { lang, id };
}

/**
 * Head tags plus the cards of the journal articles a landing links to. The landing copy
 * (src/data/commercial.ts) and the article archive are read here, so route heads/loaders
 * do not pull them into the shared browser bundle.
 */
export const getCommercialData = createServerFn({ method: "GET" })
  .validator(readInput)
  .handler(async ({ data }) => {
    const [{ articleCardView, getArticle }, { landings, commercialUi }, { commercialHead }] = await Promise.all([
      import("@/data/articles"),
      import("@/data/commercial"),
      import("@/data/commercial-seo"),
    ]);
    const cards = landings[data.id][data.lang].articles.flatMap((slug) => {
      const article = getArticle(slug);
      return article ? [articleCardView(article, data.lang)] : [];
    });
    const head = commercialHead(data.lang, new URL(getRequestUrl()).origin, data.id);
    const landing = landings[data.id][data.lang];
    // The browser gets only this landing and the short fields needed for links to the other ones.
    const kinds = Object.fromEntries(
      commercialKinds.map((kind) => {
        const item = landings[kind][data.lang];
        return [
          kind,
          data.id === "hub"
            ? { nav: item.nav, image: item.image, lead: item.lead }
            : { nav: item.nav, image: "", lead: "" },
        ];
      }),
    ) as Record<CommercialKind, { nav: string; image: string; lead: string }>;
    return { head, cards, copy: landing, ui: commercialUi[data.lang], kindCards: kinds };
  });
