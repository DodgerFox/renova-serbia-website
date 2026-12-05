import { createFileRoute } from "@tanstack/react-router";
import { ClientsIndex } from "@/components/renova/clients";
import { clientsCopy } from "@/data/clients";

export const Route = createFileRoute("/sr/clients/")({
  head: () => ({
    meta: [
      { title: clientsCopy.sr.title + " — NOVA" },
      { name: "description", content: clientsCopy.sr.description },
    ],
  }),
  component: () => <ClientsIndex lang="sr" />,
});
