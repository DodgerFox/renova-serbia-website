import { createFileRoute } from "@tanstack/react-router";
import { JournalIndex } from "@/components/renova/journal";
import { articlesIndexHead } from "@/data/journal";
import { getJournalIndex } from "@/lib/journal-data";

export const Route = createFileRoute("/en/articles/")({
  loader: () => getJournalIndex({ data: "en" }),
  head: ({ loaderData }) => articlesIndexHead("en", loaderData?.origin ?? ""),
  component: IndexPage,
});

function IndexPage() {
  const { list } = Route.useLoaderData();
  return <JournalIndex lang="en" list={list} />;
}
