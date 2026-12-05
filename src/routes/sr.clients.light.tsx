import { createFileRoute } from "@tanstack/react-router";
import { LightLanding } from "@/components/renova/clients";
import { lightCopy } from "@/data/clients";

export const Route = createFileRoute("/sr/clients/light")({
  head: () => ({
    meta: [
      { title: lightCopy.sr.h1 + " — NOVA" },
      { name: "description", content: lightCopy.sr.lead },
    ],
  }),
  component: () => <LightLanding lang="sr" />,
});
