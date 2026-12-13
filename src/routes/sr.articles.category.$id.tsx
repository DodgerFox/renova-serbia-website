import { createFileRoute, notFound } from "@tanstack/react-router";
import { JournalCategory } from "@/components/renova/journal";
import { categoryHead } from "@/data/journal";
import { getJournalCategory } from "@/lib/journal-data";

export const Route = createFileRoute("/sr/articles/category/$id")({
  loader: async ({ params }) => {
    const data = await getJournalCategory({ data: { lang: "sr", id: params.id } });
    if (!data.found) throw notFound();
    return data;
  },
  head: ({ loaderData, params }) => categoryHead("sr", loaderData?.origin ?? "", params.id, loaderData?.seo),
  component: CategoryPage,
});

function CategoryPage() {
  const { id } = Route.useParams();
  const { list } = Route.useLoaderData();
  return <JournalCategory lang="sr" id={id} list={list} />;
}
