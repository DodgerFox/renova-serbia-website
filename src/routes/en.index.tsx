import { createFileRoute } from "@tanstack/react-router";
import { HomePage } from "@/components/renova/home";
import { getHomeJournal } from "@/lib/journal-data";

export const Route = createFileRoute("/en/")({
  loader: () => getHomeJournal({ data: "en" }),
  head: ({ loaderData }) => loaderData?.head ?? { meta: [] },
  component: Home,
});

function Home() {
  const { latest } = Route.useLoaderData();
  return <HomePage lang="en" latest={latest} />;
}
