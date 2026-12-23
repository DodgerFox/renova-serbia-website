import { createFileRoute } from "@tanstack/react-router";
import { ReferralLanding } from "@/components/renova/referral";

const origin = "https://renovaserbia.team";

export const Route = createFileRoute("/en/referral")({
  component: () => <ReferralLanding lang="en" />,
  head: () => ({
    meta: [
      { title: "Referral program — 5% for a client | NOVA" },
      { name: "description", content: "Refer a renovation client and get 5% of the job cost after they pay. Belgrade and Novi Sad. Example: a €4,000 job pays you €200." },
      { property: "og:title", content: "Referral program — 5% for a client | NOVA" },
      { property: "og:description", content: "Refer a renovation client and get 5% of the job cost after they pay. Belgrade and Novi Sad. Example: a €4,000 job pays you €200." },
      { property: "og:url", content: `${origin}/en/referral` },
      { property: "og:image", content: `${origin}/og-nova.jpg` },
      { property: "og:locale", content: "en_GB" },
      { property: "og:site_name", content: "NOVA" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [
      { rel: "canonical", href: "https://renovaserbia.team/en/referral" },
      { rel: "alternate", hrefLang: "ru", href: "https://renovaserbia.team/referral" },
      { rel: "alternate", hrefLang: "en", href: "https://renovaserbia.team/en/referral" },
      { rel: "alternate", hrefLang: "sr", href: "https://renovaserbia.team/sr/referral" },
      { rel: "alternate", hrefLang: "x-default", href: "https://renovaserbia.team/referral" },
    ],
    scripts: [{ type: "application/ld+json", children: "{\"@context\": \"https://schema.org\", \"@type\": \"WebPage\", \"name\": \"Referral program — 5% for a client | NOVA\", \"description\": \"Refer a renovation client and get 5% of the job cost after they pay. Belgrade and Novi Sad. Example: a €4,000 job pays you €200.\", \"url\": \"https://renovaserbia.team/en/referral\", \"inLanguage\": \"en\", \"isPartOf\": {\"@type\": \"WebSite\", \"name\": \"NOVA\", \"url\": \"https://renovaserbia.team/\"}}" }],
  }),
});
