import { createFileRoute } from "@tanstack/react-router";
import { EstimateLanding } from "@/components/renova/clients";
import { clientsHead } from "@/data/clients-seo";
import { getClientsHead } from "@/lib/clients-data";

export const Route = createFileRoute("/en/clients/estimate")({
  loader: () => getClientsHead({ data: { lang: "en", page: "estimate" } }),
  head: ({ loaderData }) => clientsHead("en", "estimate", loaderData),
  component: () => <EstimateLanding lang="en" />,
});
