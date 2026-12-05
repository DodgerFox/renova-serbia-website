import { createFileRoute } from "@tanstack/react-router";
import { CommercialLanding } from "@/components/renova/commercial";
import { landings } from "@/data/commercial";
import { commercialHead } from "@/data/commercial-seo";
import { getCommercialData } from "@/lib/commercial-data";

export const Route = createFileRoute("/en/commercial/")({
  loader: () => getCommercialData({ data: { lang: "en", slugs: [...landings.hub.en.articles] } }),
  head: ({ loaderData }) => commercialHead("en", loaderData?.origin ?? "", "hub"),
  component: Page,
});

function Page() {
  const { cards } = Route.useLoaderData();
  return <CommercialLanding lang="en" id="hub" articles={cards} />;
}
