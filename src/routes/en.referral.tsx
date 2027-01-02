import { createFileRoute } from "@tanstack/react-router";
import { ReferralLanding } from "@/components/renova/referral";
import { getPromoHead } from "@/lib/promo-data";

export const Route = createFileRoute("/en/referral")({
  component: () => <ReferralLanding lang="en" />,
  loader: () => getPromoHead({ data: "referral-en" }),
  head: ({ loaderData }) => loaderData ?? { meta: [] },
});
