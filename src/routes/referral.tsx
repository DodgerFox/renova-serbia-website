import { createFileRoute } from "@tanstack/react-router";
import { ReferralLanding } from "@/components/renova/referral";

const origin = "https://renovaserbia.team";

export const Route = createFileRoute("/referral")({
  component: () => <ReferralLanding lang="ru" />,
  head: () => ({
    meta: [
      { title: "Реферальная программа — 5% за клиента | NOVA" },
      { name: "description", content: "Приведи клиента на ремонт и получи 5% от стоимости работ после оплаты. Белград и Нови-Сад. Пример: с ремонта на 4 000 € выплата 200 €." },
      { property: "og:title", content: "Реферальная программа — 5% за клиента | NOVA" },
      { property: "og:description", content: "Приведи клиента на ремонт и получи 5% от стоимости работ после оплаты. Белград и Нови-Сад. Пример: с ремонта на 4 000 € выплата 200 €." },
      { property: "og:url", content: `${origin}/referral` },
      { property: "og:image", content: `${origin}/og-nova.jpg` },
      { property: "og:locale", content: "ru_RU" },
      { property: "og:site_name", content: "NOVA" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [
      { rel: "canonical", href: "https://renovaserbia.team/referral" },
      { rel: "alternate", hrefLang: "ru", href: "https://renovaserbia.team/referral" },
      { rel: "alternate", hrefLang: "en", href: "https://renovaserbia.team/en/referral" },
      { rel: "alternate", hrefLang: "sr", href: "https://renovaserbia.team/sr/referral" },
      { rel: "alternate", hrefLang: "x-default", href: "https://renovaserbia.team/referral" },
    ],
    scripts: [{ type: "application/ld+json", children: "{\"@context\": \"https://schema.org\", \"@type\": \"WebPage\", \"name\": \"Реферальная программа — 5% за клиента | NOVA\", \"description\": \"Приведи клиента на ремонт и получи 5% от стоимости работ после оплаты. Белград и Нови-Сад. Пример: с ремонта на 4 000 € выплата 200 €.\", \"url\": \"https://renovaserbia.team/referral\", \"inLanguage\": \"ru\", \"isPartOf\": {\"@type\": \"WebSite\", \"name\": \"NOVA\", \"url\": \"https://renovaserbia.team/\"}}" }],
  }),
});
