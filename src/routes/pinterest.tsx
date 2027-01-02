import { createFileRoute } from "@tanstack/react-router";
import { PinterestLanding } from "@/components/renova/pinterest";
import { getPromoHead } from "@/lib/promo-data";

export const Route = createFileRoute("/pinterest")({
  component: () => <PinterestLanding lang="ru" />,
  loader: () => getPromoHead({ data: "pinterest-ru" }),
  head: ({ loaderData }) => loaderData ?? { meta: [] },
});
