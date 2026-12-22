import { createFileRoute } from "@tanstack/react-router";
import { ReferralLanding } from "@/components/renova/referral";

export const Route = createFileRoute("/en/referral")({
  component: () => <ReferralLanding lang="en" />,
  head: () => ({
    meta: [
      { title: "Referral program — 5% for a client | NOVA" },
      { name: "description", content: "Refer a renovation client and get 5% of the job cost. Belgrade and Novi Sad." },
    ],
  }),
});
