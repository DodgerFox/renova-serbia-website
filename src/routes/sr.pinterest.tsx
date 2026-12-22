import { createFileRoute } from "@tanstack/react-router";
import { PinterestLanding } from "@/components/renova/pinterest";

export const Route = createFileRoute("/sr/pinterest")({
  component: () => <PinterestLanding lang="sr" />,
  head: () => ({
    meta: [
      { title: "Renoviranje kao na Pinterestu — NOVA" },
      { name: "description", content: "Skupljamo reference sa Pinteresta, pretvaramo ih u stvarne materijale i pravimo stan koji izgleda kao na slici. Beograd i Novi Sad." },
    ],
  }),
});
