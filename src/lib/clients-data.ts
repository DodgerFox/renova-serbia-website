import { createServerFn } from "@tanstack/react-start";
import { getRequestUrl } from "@tanstack/react-start/server";
import type { Lang } from "@/data/site";
import type { ClientsHeadData, ClientsPage } from "@/data/clients-seo";

function readInput(input: unknown) {
  const raw = (input && typeof input === "object" ? input : {}) as Record<string, unknown>;
  const lang: Lang = raw.lang === "en" || raw.lang === "sr" ? raw.lang : "ru";
  const page: ClientsPage = raw.page === "light" || raw.page === "estimate" ? raw.page : "index";
  return { lang, page };
}

/** Head data for the /clients pages. The landing copy is read here so the shared browser bundle does not carry it. */
export const getClientsHead = createServerFn({ method: "GET" })
  .validator(readInput)
  .handler(async ({ data }): Promise<ClientsHeadData> => {
    const { clientsCopy, estimateCopy, lightCopy } = await import("@/data/clients");
    const origin = new URL(getRequestUrl()).origin;
    if (data.page === "light") {
      const copy = lightCopy[data.lang];
      return { origin, title: copy.h1, description: copy.lead, faq: copy.faq.map(([q, a]) => [q, a]) };
    }
    if (data.page === "estimate") {
      const copy = estimateCopy[data.lang];
      return { origin, title: copy.h1, description: copy.lead, faq: copy.faq.map(([q, a]) => [q, a]) };
    }
    const copy = clientsCopy[data.lang];
    return { origin, title: copy.title, description: copy.description, faq: [] };
  });
