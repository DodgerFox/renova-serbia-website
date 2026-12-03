import { createFileRoute, notFound } from "@tanstack/react-router";
import { JournalArticle } from "@/components/renova/journal";
import { articleHead } from "@/data/journal";
import { getJournalArticle } from "@/lib/journal-data";

export const Route = createFileRoute("/sr/articles/$slug")({
  loader: async ({ params }) => {
    const data = await getJournalArticle({ data: { lang: "sr", slug: params.slug } });
    if (!data.article) throw notFound();
    return data;
  },
  head: ({ loaderData }) => articleHead("sr", loaderData?.origin ?? "", loaderData?.article ?? undefined),
  component: ArticlePage,
});

function ArticlePage() {
  const { article, related } = Route.useLoaderData();
  return article ? <JournalArticle lang="sr" article={article} related={related} /> : null;
}
