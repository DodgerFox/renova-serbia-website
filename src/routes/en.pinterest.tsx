import { createFileRoute } from "@tanstack/react-router";
import { PinterestLanding } from "@/components/renova/pinterest";

export const Route = createFileRoute("/en/pinterest")({
  component: () => <PinterestLanding lang="en" />,
  head: () => ({
    meta: [
      { title: "Renovation like on Pinterest — NOVA" },
      { name: "description", content: "We collect Pinterest references, turn them into real materials, and make the apartment look like the picture. Belgrade and Novi Sad." },
    ],
  }),
});
