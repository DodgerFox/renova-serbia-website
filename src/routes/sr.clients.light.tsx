import { createFileRoute } from "@tanstack/react-router";
import { LightLanding } from "@/components/renova/clients";
import { clientsHead } from "@/data/clients-seo";
import { getClientsHead } from "@/lib/clients-data";

export const Route = createFileRoute("/sr/clients/light")({
  loader: () => getClientsHead({ data: { lang: "sr", page: "light" } }),
  head: ({ loaderData }) => clientsHead("sr", "light", loaderData),
  component: () => <LightLanding lang="sr" />,
});
