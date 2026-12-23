import { createFileRoute } from "@tanstack/react-router";
import { ReferralLanding } from "@/components/renova/referral";

const origin = "https://renovaserbia.team";

export const Route = createFileRoute("/sr/referral")({
  component: () => <ReferralLanding lang="sr" />,
  head: () => ({
    meta: [
      { title: "Referalni program — 5% za klijenta | NOVA" },
      { name: "description", content: "Dovedite klijenta na renoviranje i dobijte 5% od cene radova nakon plaćanja. Beograd i Novi Sad. Primer: renoviranje od 4.000 € donosi 200 €." },
      { property: "og:title", content: "Referalni program — 5% za klijenta | NOVA" },
      { property: "og:description", content: "Dovedite klijenta na renoviranje i dobijte 5% od cene radova nakon plaćanja. Beograd i Novi Sad. Primer: renoviranje od 4.000 € donosi 200 €." },
      { property: "og:url", content: `${origin}/sr/referral` },
      { property: "og:image", content: `${origin}/og-nova.jpg` },
      { property: "og:locale", content: "sr_RS" },
      { property: "og:site_name", content: "NOVA" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [
      { rel: "canonical", href: "https://renovaserbia.team/sr/referral" },
      { rel: "alternate", hrefLang: "ru", href: "https://renovaserbia.team/referral" },
      { rel: "alternate", hrefLang: "en", href: "https://renovaserbia.team/en/referral" },
      { rel: "alternate", hrefLang: "sr", href: "https://renovaserbia.team/sr/referral" },
      { rel: "alternate", hrefLang: "x-default", href: "https://renovaserbia.team/referral" },
    ],
    scripts: [{ type: "application/ld+json", children: "{\"@context\": \"https://schema.org\", \"@type\": \"WebPage\", \"name\": \"Referalni program — 5% za klijenta | NOVA\", \"description\": \"Dovedite klijenta na renoviranje i dobijte 5% od cene radova nakon plaćanja. Beograd i Novi Sad. Primer: renoviranje od 4.000 € donosi 200 €.\", \"url\": \"https://renovaserbia.team/sr/referral\", \"inLanguage\": \"sr\", \"isPartOf\": {\"@type\": \"WebSite\", \"name\": \"NOVA\", \"url\": \"https://renovaserbia.team/\"}}" }],
  }),
});
