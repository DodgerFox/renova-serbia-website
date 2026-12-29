import { createFileRoute, notFound, redirect } from "@tanstack/react-router";
import { ServiceLanding } from "@/components/renova/service";
import { findServiceBySlug, servicePath } from "@/data/service-paths";
import { getServiceData } from "@/lib/services-data";

export const Route = createFileRoute("/en/services/$id")({
  loader: async ({ params }) => {
    // params.id is the URL slug; another language's slug or the old shared id 301s to this language's slug.
    const found = findServiceBySlug(params.id, "en");
    if (!found) throw notFound();
    if (!found.canonical) throw redirect({ href: servicePath("en", found.id), statusCode: 301 });
    const id = found.id;
    const data = await getServiceData({ data: { lang: "en", id } });
    return { ...data, id };
  },
  head: ({ loaderData }) => loaderData?.head ?? { meta: [] },
  component: Page,
});

function Page() {
  const { cards, id, copy } = Route.useLoaderData();
  return <ServiceLanding lang="en" id={id} articles={cards} copy={copy} />;
}
