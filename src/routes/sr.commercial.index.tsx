import { createFileRoute } from "@tanstack/react-router";
import { CommercialLanding } from "@/components/renova/commercial";
import { landings } from "@/data/commercial";
import { commercialHead } from "@/data/commercial-seo";
import { getCommercialData } from "@/lib/commercial-data";

export const Route = createFileRoute("/sr/commercial/")({
  loader: () => getCommercialData({ data: { lang: "sr", slugs: [...landings.hub.sr.articles] } }),
  head: ({ loaderData }) => commercialHead("sr", loaderData?.origin ?? "", "hub"),
  component: Page,
});

function Page() {
  const { cards } = Route.useLoaderData();
  return <CommercialLanding lang="sr" id="hub" articles={cards} />;
}
