import { createFileRoute } from "@tanstack/react-router";
import { LightLanding } from "@/components/renova/clients";
import { clientsHead } from "@/data/clients-seo";
import { getClientsHead } from "@/lib/clients-data";

export const Route = createFileRoute("/en/clients/light")({
  loader: () => getClientsHead({ data: { lang: "en", page: "light" } }),
  head: ({ loaderData }) => clientsHead("en", "light", loaderData),
  component: () => <LightLanding lang="en" />,
});
