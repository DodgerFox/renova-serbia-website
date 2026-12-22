import { createFileRoute } from "@tanstack/react-router";
import { PinterestLanding } from "@/components/renova/pinterest";

const origin = "https://renovaserbia.team";

export const Route = createFileRoute("/sr/pinterest")({
  component: () => <PinterestLanding lang="sr" />,
  head: () => ({
    meta: [
      { title: "Renoviranje stana kao na Pinterestu — Beograd i Novi Sad | NOVA" },
      { name: "description", content: "Skupljamo reference sa Pinteresta, pretvaramo ih u stvarne materijale i pravimo stan koji izgleda kao na slici. Ključ u ruke, Beograd i Novi Sad. Merenje besplatno, plaćanje 50/50." },
      { name: "keywords", content: "renoviranje kao na Pinterestu, renoviranje stana Beograd, enterijer ključ u ruke, Novi Sad, reference Pinterest, NOVA" },
      { name: "robots", content: "index, follow, max-image-preview:large" },
      { property: "og:title", content: "Renoviranje kao na Pinterestu — NOVA" },
      { property: "og:description", content: "Skupljamo reference i pravimo stan kao na slici. Beograd i Novi Sad." },
      { property: "og:url", content: `${origin}/sr/pinterest` },
      { property: "og:image", content: `${origin}/og-nova.jpg` },
      { property: "og:locale", content: "sr_RS" },
      { property: "og:site_name", content: "NOVA" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [
      { rel: "canonical", href: `${origin}/sr/pinterest` },
      { rel: "alternate", hrefLang: "ru", href: `${origin}/pinterest` },
      { rel: "alternate", hrefLang: "en", href: `${origin}/en/pinterest` },
      { rel: "alternate", hrefLang: "sr", href: `${origin}/sr/pinterest` },
      { rel: "alternate", hrefLang: "x-default", href: `${origin}/pinterest` },
    ],
  }),
});
