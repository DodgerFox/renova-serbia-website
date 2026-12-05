import { createFileRoute, notFound } from "@tanstack/react-router";
import { CommercialLanding } from "@/components/renova/commercial";
import { landings } from "@/data/commercial";
import { isCommercialKind } from "@/data/commercial-paths";
import { commercialHead } from "@/data/commercial-seo";
import { getCommercialData } from "@/lib/commercial-data";

export const Route = createFileRoute("/en/commercial/$kind")({
  loader: async ({ params }) => {
    const kind = params.kind;
    if (!isCommercialKind(kind)) throw notFound();
    const data = await getCommercialData({ data: { lang: "en", slugs: [...landings[kind].en.articles] } });
    return { ...data, kind };
  },
  head: ({ loaderData }) => (loaderData ? commercialHead("en", loaderData.origin, loaderData.kind) : { meta: [] }),
  component: Page,
});

function Page() {
  const { cards, kind } = Route.useLoaderData();
  return <CommercialLanding lang="en" id={kind} articles={cards} />;
}
