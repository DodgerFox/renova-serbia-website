import { createFileRoute } from "@tanstack/react-router";
import { ReferralLanding } from "@/components/renova/referral";
import { getPromoHead } from "@/lib/promo-data";

export const Route = createFileRoute("/referral")({
  component: () => <ReferralLanding lang="ru" />,
  loader: () => getPromoHead({ data: "referral-ru" }),
  head: ({ loaderData }) => loaderData ?? { meta: [] },
});
