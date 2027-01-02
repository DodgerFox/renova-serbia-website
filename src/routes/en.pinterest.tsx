import { createFileRoute } from "@tanstack/react-router";
import { PinterestLanding } from "@/components/renova/pinterest";
import { getPromoHead } from "@/lib/promo-data";

export const Route = createFileRoute("/en/pinterest")({
  component: () => <PinterestLanding lang="en" />,
  loader: () => getPromoHead({ data: "pinterest-en" }),
  head: ({ loaderData }) => loaderData ?? { meta: [] },
});
