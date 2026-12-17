import { createFileRoute, notFound } from "@tanstack/react-router";
import { ServiceLanding } from "@/components/renova/service";
import { isServiceId } from "@/data/service-paths";
import { getServiceData } from "@/lib/services-data";

export const Route = createFileRoute("/sr/services/$id")({
  loader: async ({ params }) => {
    const id = params.id;
    if (!isServiceId(id)) throw notFound();
    const data = await getServiceData({ data: { lang: "sr", id } });
    return { ...data, id };
  },
  head: ({ loaderData }) => loaderData?.head ?? { meta: [] },
  component: Page,
});

function Page() {
  const { cards, id } = Route.useLoaderData();
  return <ServiceLanding lang="sr" id={id} articles={cards} />;
}
