import { createFileRoute } from "@tanstack/react-router";
import { ClientsIndex } from "@/components/renova/clients";
import { clientsHead } from "@/data/clients-seo";
import { getClientsHead } from "@/lib/clients-data";

export const Route = createFileRoute("/en/clients/")({
  loader: () => getClientsHead({ data: { lang: "en", page: "index" } }),
  head: ({ loaderData }) => clientsHead("en", "index", loaderData),
  component: () => <ClientsIndex lang="en" />,
});
