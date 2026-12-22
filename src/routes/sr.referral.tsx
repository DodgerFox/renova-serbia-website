import { createFileRoute } from "@tanstack/react-router";
import { ReferralLanding } from "@/components/renova/referral";

export const Route = createFileRoute("/sr/referral")({
  component: () => <ReferralLanding lang="sr" />,
  head: () => ({
    meta: [
      { title: "Referalni program — 5% za klijenta | NOVA" },
      { name: "description", content: "Dovedite klijenta na renoviranje i dobijte 5% od cene radova. Beograd i Novi Sad." },
    ],
  }),
});
