import { createFileRoute } from "@tanstack/react-router";
import { PinterestLanding } from "@/components/renova/pinterest";

const origin = "https://renovaserbia.team";

export const Route = createFileRoute("/en/pinterest")({
  component: () => <PinterestLanding lang="en" />,
  head: () => ({
    meta: [
      { title: "Apartment renovation like on Pinterest — Belgrade and Novi Sad | NOVA" },
      { name: "description", content: "We collect Pinterest references, turn them into real materials, and make the apartment look like the picture. Turnkey, Belgrade and Novi Sad. Measure free, 50/50 payment." },
      { name: "keywords", content: "Pinterest renovation, apartment renovation Belgrade, turnkey interior, Novi Sad renovation, Pinterest references, NOVA" },
      { name: "robots", content: "index, follow, max-image-preview:large" },
      { property: "og:title", content: "Renovation like on Pinterest — NOVA" },
      { property: "og:description", content: "We collect references and make the apartment look like the picture. Belgrade and Novi Sad." },
      { property: "og:url", content: `${origin}/en/pinterest` },
      { property: "og:image", content: `${origin}/og-nova.jpg` },
      { property: "og:locale", content: "en_GB" },
      { property: "og:site_name", content: "NOVA" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [
      { rel: "canonical", href: `${origin}/en/pinterest` },
      { rel: "alternate", hrefLang: "ru", href: `${origin}/pinterest` },
      { rel: "alternate", hrefLang: "en", href: `${origin}/en/pinterest` },
      { rel: "alternate", hrefLang: "sr", href: `${origin}/sr/pinterest` },
      { rel: "alternate", hrefLang: "x-default", href: `${origin}/pinterest` },
    ],
  }),
});
