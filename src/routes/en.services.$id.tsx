import { createFileRoute, notFound } from "@tanstack/react-router";
import { ServiceLanding } from "@/components/renova/service";
import { isServiceId } from "@/data/service-paths";
import { getServiceData } from "@/lib/services-data";

export const Route = createFileRoute("/en/services/$id")({
  loader: async ({ params }) => {
    const id = params.id;
    if (!isServiceId(id)) throw notFound();
    const data = await getServiceData({ data: { lang: "en", id } });
    return { ...data, id };
  },
  head: ({ loaderData }) => loaderData?.head ?? { meta: [] },
  component: Page,
});

function Page() {
  const { cards, id } = Route.useLoaderData();
  return <ServiceLanding lang="en" id={id} articles={cards} />;
}
