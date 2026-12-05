import { createFileRoute } from "@tanstack/react-router";
import { LightLanding } from "@/components/renova/clients";
import { clientsHead } from "@/data/clients-seo";
import { getClientsHead } from "@/lib/clients-data";

export const Route = createFileRoute("/clients/light")({
  loader: () => getClientsHead({ data: { lang: "ru", page: "light" } }),
  head: ({ loaderData }) => clientsHead("ru", "light", loaderData),
  component: () => <LightLanding lang="ru" />,
});
