import { createFileRoute } from "@tanstack/react-router";
import { ClientsIndex } from "@/components/renova/clients";
import { clientsHead } from "@/data/clients-seo";
import { getClientsHead } from "@/lib/clients-data";

export const Route = createFileRoute("/clients/")({
  loader: () => getClientsHead({ data: { lang: "ru", page: "index" } }),
  head: ({ loaderData }) => clientsHead("ru", "index", loaderData),
  component: () => <ClientsIndex lang="ru" />,
});
