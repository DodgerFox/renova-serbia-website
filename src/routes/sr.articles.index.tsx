import { createFileRoute } from "@tanstack/react-router";
import { JournalIndex } from "@/components/renova/journal";
import { articlesIndexHead } from "@/data/journal";
import { getJournalIndex } from "@/lib/journal-data";

export const Route = createFileRoute("/sr/articles/")({
  loader: () => getJournalIndex({ data: "sr" }),
  head: ({ loaderData }) => articlesIndexHead("sr", loaderData?.origin ?? ""),
  component: IndexPage,
});

function IndexPage() {
  const { list } = Route.useLoaderData();
  return <JournalIndex lang="sr" list={list} />;
}
