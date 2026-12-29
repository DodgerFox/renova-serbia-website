import { createFileRoute, notFound } from "@tanstack/react-router";
import { CommercialLanding } from "@/components/renova/commercial";
import { isCommercialKind } from "@/data/commercial-paths";
import { getCommercialData } from "@/lib/commercial-data";

export const Route = createFileRoute("/en/commercial/$kind")({
  loader: async ({ params }) => {
    const kind = params.kind;
    if (!isCommercialKind(kind)) throw notFound();
    const data = await getCommercialData({ data: { lang: "en", id: kind } });
    return { ...data, kind };
  },
  head: ({ loaderData }) => loaderData?.head ?? { meta: [] },
  component: Page,
});

function Page() {
  const data = Route.useLoaderData();
  return <CommercialLanding lang="en" id={data.kind} articles={data.cards} view={data} />;
}
