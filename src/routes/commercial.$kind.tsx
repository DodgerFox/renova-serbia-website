import { createFileRoute, notFound } from "@tanstack/react-router";
import { CommercialLanding } from "@/components/renova/commercial";
import { landings } from "@/data/commercial";
import { isCommercialKind } from "@/data/commercial-paths";
import { commercialHead } from "@/data/commercial-seo";
import { getCommercialData } from "@/lib/commercial-data";

export const Route = createFileRoute("/commercial/$kind")({
  loader: async ({ params }) => {
    const kind = params.kind;
    if (!isCommercialKind(kind)) throw notFound();
    const data = await getCommercialData({ data: { lang: "ru", slugs: [...landings[kind].ru.articles] } });
    return { ...data, kind };
  },
  head: ({ loaderData }) => (loaderData ? commercialHead("ru", loaderData.origin, loaderData.kind) : { meta: [] }),
  component: Page,
});

function Page() {
  const { cards, kind } = Route.useLoaderData();
  return <CommercialLanding lang="ru" id={kind} articles={cards} />;
}
