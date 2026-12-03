import { createFileRoute } from "@tanstack/react-router";
import { HomePage } from "@/components/renova/home";
import { seoHead } from "@/data/seo";
import { getHomeJournal } from "@/lib/journal-data";

export const Route = createFileRoute("/sr/")({
  loader: () => getHomeJournal({ data: "sr" }),
  head: ({ loaderData }) => seoHead("sr", loaderData?.origin ?? ""),
  component: Home,
});

function Home() {
  const { latest } = Route.useLoaderData();
  return <HomePage lang="sr" latest={latest} />;
}
