import { createFileRoute } from "@tanstack/react-router";
import { EstimateLanding } from "@/components/renova/clients";
import { clientsHead } from "@/data/clients-seo";
import { getClientsHead } from "@/lib/clients-data";

export const Route = createFileRoute("/clients/estimate")({
  loader: () => getClientsHead({ data: { lang: "ru", page: "estimate" } }),
  head: ({ loaderData }) => clientsHead("ru", "estimate", loaderData),
  component: () => <EstimateLanding lang="ru" />,
});
