import { createFileRoute } from "@tanstack/react-router";
import { ReferralLanding } from "@/components/renova/referral";
import { getPromoHead } from "@/lib/promo-data";

export const Route = createFileRoute("/sr/referral")({
  component: () => <ReferralLanding lang="sr" />,
  loader: () => getPromoHead({ data: "referral-sr" }),
  head: ({ loaderData }) => loaderData ?? { meta: [] },
});
