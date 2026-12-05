import { createFileRoute } from "@tanstack/react-router";
import { ClientsIndex } from "@/components/renova/clients";
import { clientsHead } from "@/data/clients-seo";
import { getClientsHead } from "@/lib/clients-data";

export const Route = createFileRoute("/sr/clients/")({
  loader: () => getClientsHead({ data: { lang: "sr", page: "index" } }),
  head: ({ loaderData }) => clientsHead("sr", "index", loaderData),
  component: () => <ClientsIndex lang="sr" />,
});
