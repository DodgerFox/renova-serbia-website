import { createFileRoute, notFound, redirect } from "@tanstack/react-router";
import { JournalArticle } from "@/components/renova/journal";
import { articleHead } from "@/data/journal";
import { getJournalArticle } from "@/lib/journal-data";

export const Route = createFileRoute("/en/articles/$slug")({
  loader: async ({ params }) => {
    const data = await getJournalArticle({ data: { lang: "en", slug: params.slug } });
    // Another language's slug (or the old shared RU slug under /en, /sr) 301s to this language's slug.
    if (data.redirect) throw redirect({ href: data.redirect, statusCode: 301 });
    if (!data.article) throw notFound();
    return data;
  },
  head: ({ loaderData }) => articleHead("en", loaderData?.origin ?? "", loaderData?.article ?? undefined),
  component: ArticlePage,
});

function ArticlePage() {
  const { article, related } = Route.useLoaderData();
  return article ? <JournalArticle lang="en" article={article} related={related} /> : null;
}
