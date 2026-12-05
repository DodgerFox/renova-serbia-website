import { createFileRoute } from "@tanstack/react-router";
import { ClientsIndex } from "@/components/renova/clients";
import { clientsCopy } from "@/data/clients";

export const Route = createFileRoute("/en/clients/")({
  head: () => ({
    meta: [
      { title: clientsCopy.en.title + " — NOVA" },
      { name: "description", content: clientsCopy.en.description },
    ],
  }),
  component: () => <ClientsIndex lang="en" />,
});
