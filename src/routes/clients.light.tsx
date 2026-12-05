import { createFileRoute } from "@tanstack/react-router";
import { LightLanding } from "@/components/renova/clients";
import { lightCopy } from "@/data/clients";

export const Route = createFileRoute("/clients/light")({
  head: () => ({
    meta: [
      { title: lightCopy.ru.h1 + " — NOVA" },
      { name: "description", content: lightCopy.ru.lead },
    ],
  }),
  component: () => <LightLanding lang="ru" />,
});
