import { createFileRoute } from "@tanstack/react-router";
import { CommercialLanding } from "@/components/renova/commercial";
import { landings } from "@/data/commercial";
import { commercialHead } from "@/data/commercial-seo";
import { getCommercialData } from "@/lib/commercial-data";

export const Route = createFileRoute("/commercial/")({
  loader: () => getCommercialData({ data: { lang: "ru", slugs: [...landings.hub.ru.articles] } }),
  head: ({ loaderData }) => commercialHead("ru", loaderData?.origin ?? "", "hub"),
  component: Page,
});

function Page() {
  const { cards } = Route.useLoaderData();
  return <CommercialLanding lang="ru" id="hub" articles={cards} />;
}
