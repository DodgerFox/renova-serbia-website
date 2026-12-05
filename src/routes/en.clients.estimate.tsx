import { createFileRoute } from "@tanstack/react-router";
import { EstimateLanding } from "@/components/renova/clients";
import { estimateCopy } from "@/data/clients";

export const Route = createFileRoute("/en/clients/estimate")({
  head: () => ({
    meta: [
      { title: estimateCopy.en.h1 + " — NOVA" },
      { name: "description", content: estimateCopy.en.lead },
    ],
  }),
  component: () => <EstimateLanding lang="en" />,
});
