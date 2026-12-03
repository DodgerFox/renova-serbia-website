import { createFileRoute } from "@tanstack/react-router";
import { HomePage } from "@/components/renova/home";
import { seoHead } from "@/data/seo";
import { getHomeJournal } from "@/lib/journal-data";

export const Route = createFileRoute("/en/")({
  loader: () => getHomeJournal({ data: "en" }),
  head: ({ loaderData }) => seoHead("en", loaderData?.origin ?? ""),
  component: Home,
});

function Home() {
  const { latest } = Route.useLoaderData();
  return <HomePage lang="en" latest={latest} />;
}
