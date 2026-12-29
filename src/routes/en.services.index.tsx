import { createFileRoute } from "@tanstack/react-router";
import { ServicesHub } from "@/components/renova/services-hub";
import { getServicesHubData } from "@/lib/services-data";

export const Route = createFileRoute("/en/services/")({
  loader: () => getServicesHubData({ data: "en" }),
  head: ({ loaderData }) => loaderData?.head ?? { meta: [] },
  component: Page,
});

function Page() {
  const { commercial } = Route.useLoaderData();
  return <ServicesHub lang="en" commercial={commercial} />;
}
