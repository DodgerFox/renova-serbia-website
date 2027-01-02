import { createFileRoute } from "@tanstack/react-router";
import { PinterestLanding } from "@/components/renova/pinterest";
import { getPromoHead } from "@/lib/promo-data";

export const Route = createFileRoute("/sr/pinterest")({
  component: () => <PinterestLanding lang="sr" />,
  loader: () => getPromoHead({ data: "pinterest-sr" }),
  head: ({ loaderData }) => loaderData ?? { meta: [] },
});
