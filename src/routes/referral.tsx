import { createFileRoute } from "@tanstack/react-router";
import { ReferralLanding } from "@/components/renova/referral";

export const Route = createFileRoute("/referral")({
  component: () => <ReferralLanding lang="ru" />,
  head: () => ({
    meta: [
      { title: "Реферальная программа — 5% за клиента | NOVA" },
      { name: "description", content: "Приведи клиента на ремонт и получи 5% от стоимости работ. Белград и Нови-Сад." },
    ],
  }),
});
