import { createFileRoute } from "@tanstack/react-router";
import { ClientsIndex } from "@/components/renova/clients";
import { clientsCopy } from "@/data/clients";

export const Route = createFileRoute("/clients/")({
  head: () => ({
    meta: [
      { title: clientsCopy.ru.title + " — NOVA" },
      { name: "description", content: clientsCopy.ru.description },
    ],
  }),
  component: () => <ClientsIndex lang="ru" />,
});
