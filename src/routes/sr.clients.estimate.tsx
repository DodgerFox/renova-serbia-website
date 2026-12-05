import { createFileRoute } from "@tanstack/react-router";
import { EstimateLanding } from "@/components/renova/clients";
import { clientsHead } from "@/data/clients-seo";
import { getClientsHead } from "@/lib/clients-data";

export const Route = createFileRoute("/sr/clients/estimate")({
  loader: () => getClientsHead({ data: { lang: "sr", page: "estimate" } }),
  head: ({ loaderData }) => clientsHead("sr", "estimate", loaderData),
  component: () => <EstimateLanding lang="sr" />,
});
