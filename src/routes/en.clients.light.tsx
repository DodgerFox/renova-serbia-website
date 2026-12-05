import { createFileRoute } from "@tanstack/react-router";
import { LightLanding } from "@/components/renova/clients";
import { lightCopy } from "@/data/clients";

export const Route = createFileRoute("/en/clients/light")({
  head: () => ({
    meta: [
      { title: lightCopy.en.h1 + " — NOVA" },
      { name: "description", content: lightCopy.en.lead },
    ],
  }),
  component: () => <LightLanding lang="en" />,
});
