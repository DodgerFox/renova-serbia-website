import { createFileRoute } from "@tanstack/react-router";
import { CommercialLanding } from "@/components/renova/commercial";
import { getCommercialData } from "@/lib/commercial-data";

export const Route = createFileRoute("/sr/commercial/")({
  loader: () => getCommercialData({ data: { lang: "sr", id: "hub" } }),
  head: ({ loaderData }) => loaderData?.head ?? { meta: [] },
  component: Page,
});

function Page() {
  const data = Route.useLoaderData();
  return <CommercialLanding lang="sr" id="hub" articles={data.cards} view={data} />;
}
