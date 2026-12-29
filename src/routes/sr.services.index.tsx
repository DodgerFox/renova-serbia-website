import { createFileRoute } from "@tanstack/react-router";
import { ServicesHub } from "@/components/renova/services-hub";
import { getServicesHubData } from "@/lib/services-data";

export const Route = createFileRoute("/sr/services/")({
  loader: () => getServicesHubData({ data: "sr" }),
  head: ({ loaderData }) => loaderData?.head ?? { meta: [] },
  component: Page,
});

function Page() {
  const { commercial } = Route.useLoaderData();
  return <ServicesHub lang="sr" commercial={commercial} />;
}
