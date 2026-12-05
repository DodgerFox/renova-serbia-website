import { createFileRoute } from "@tanstack/react-router";
import { EstimateLanding } from "@/components/renova/clients";
import { estimateCopy } from "@/data/clients";

export const Route = createFileRoute("/sr/clients/estimate")({
  head: () => ({
    meta: [
      { title: estimateCopy.sr.h1 + " — NOVA" },
      { name: "description", content: estimateCopy.sr.lead },
    ],
  }),
  component: () => <EstimateLanding lang="sr" />,
});
