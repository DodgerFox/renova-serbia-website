import { createFileRoute } from "@tanstack/react-router";
import { CommercialLanding } from "@/components/renova/commercial";
import { getCommercialData } from "@/lib/commercial-data";

export const Route = createFileRoute("/commercial/")({
  loader: () => getCommercialData({ data: { lang: "ru", id: "hub" } }),
  head: ({ loaderData }) => loaderData?.head ?? { meta: [] },
  component: Page,
});

function Page() {
  const data = Route.useLoaderData();
  return <CommercialLanding lang="ru" id="hub" articles={data.cards} view={data} />;
}
