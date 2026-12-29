import { createServerFn } from "@tanstack/react-start";
import { getRequestUrl } from "@tanstack/react-start/server";
import type { Lang } from "@/data/site";
import { isServiceId, type ServiceId } from "@/data/service-paths";

function readInput(input: unknown) {
  const raw = (input && typeof input === "object" ? input : {}) as Record<string, unknown>;
  const lang: Lang = raw.lang === "en" || raw.lang === "sr" ? raw.lang : "ru";
  const id: ServiceId = typeof raw.id === "string" && isServiceId(raw.id) ? raw.id : "bathroom-belgrade";
  return { lang, id };
}

/** Head tags plus the cards of the journal articles a service landing links to (the archive stays on the server). */
export const getServiceData = createServerFn({ method: "GET" })
  .validator(readInput)
  .handler(async ({ data }) => {
    const [{ articleCardView, getArticle }, { services }, { serviceHead }] = await Promise.all([
      import("@/data/articles"),
      import("@/data/services"),
      import("@/data/services-seo"),
    ]);
    const cards = services[data.id][data.lang].articles.flatMap((slug) => {
      const article = getArticle(slug);
      return article ? [articleCardView(article, data.lang)] : [];
    });
    const head = serviceHead(data.lang, new URL(getRequestUrl()).origin, data.id);
    // Only this page's copy goes to the browser, not every service in all three languages.
    return { head, cards, copy: services[data.id][data.lang] };
  });

/** Services hub: head tags plus the short labels of the commercial landings linked from the hub. */
export const getServicesHubData = createServerFn({ method: "GET" })
  .validator((input: unknown): Lang => (input === "en" || input === "sr" ? input : "ru"))
  .handler(async ({ data: lang }) => {
    const [{ servicesHubHead }, { landings }] = await Promise.all([
      import("@/data/services-hub"),
      import("@/data/commercial"),
    ]);
    const { commercialKinds } = await import("@/data/commercial-paths");
    return {
      head: servicesHubHead(lang, new URL(getRequestUrl()).origin),
      commercial: commercialKinds.map((kind) => ({ kind, label: landings[kind][lang].nav })),
    };
  });
