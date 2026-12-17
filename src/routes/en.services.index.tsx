import { createFileRoute } from "@tanstack/react-router";
import { createServerFn } from "@tanstack/react-start";
import { getRequestUrl } from "@tanstack/react-start/server";
import { ServicesHub } from "@/components/renova/services-hub";

// The hub copy and SEO live on the server so they stay out of the shared browser bundle.
const getHubHead = createServerFn({ method: "GET" }).handler(async () => {
  const { servicesHubHead } = await import("@/data/services-hub");
  return servicesHubHead("en", new URL(getRequestUrl()).origin);
});

export const Route = createFileRoute("/en/services/")({
  loader: () => getHubHead(),
  head: ({ loaderData }) => loaderData ?? { meta: [] },
  component: Page,
});

function Page() {
  return <ServicesHub lang="en" />;
}
