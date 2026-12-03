import { createFileRoute } from "@tanstack/react-router";
import { HomePage } from "@/components/renova/home";
import { seoHead } from "@/data/seo";
import { getHomeJournal } from "@/lib/journal-data";

export const Route = createFileRoute("/")({
  loader: () => getHomeJournal({ data: "ru" }),
  head: ({ loaderData }) => seoHead("ru", loaderData?.origin ?? ""),
  component: Home,
});

function Home() {
  const { latest } = Route.useLoaderData();
  return <HomePage lang="ru" latest={latest} />;
}
