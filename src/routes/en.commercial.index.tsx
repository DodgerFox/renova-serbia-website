import { createFileRoute } from "@tanstack/react-router";
import { CommercialLanding } from "@/components/renova/commercial";
import { getCommercialData } from "@/lib/commercial-data";

export const Route = createFileRoute("/en/commercial/")({
  loader: () => getCommercialData({ data: { lang: "en", id: "hub" } }),
  head: ({ loaderData }) => loaderData?.head ?? { meta: [] },
  component: Page,
});

function Page() {
  const data = Route.useLoaderData();
  return <CommercialLanding lang="en" id="hub" articles={data.cards} view={data} />;
}
