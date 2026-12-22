import { createFileRoute } from "@tanstack/react-router";
import { PinterestLanding } from "@/components/renova/pinterest";

const origin = "https://renovaserbia.team";

export const Route = createFileRoute("/pinterest")({
  component: () => <PinterestLanding lang="ru" />,
  head: () => ({
    meta: [
      { title: "Ремонт квартиры как в Pinterest — Белград и Нови-Сад | NOVA" },
      { name: "description", content: "Соберём референсы с Pinterest, переведём в реальные материалы и сделаем квартиру как на картинке. Под ключ, Белград и Нови-Сад. Замер бесплатно, оплата 50/50." },
      { name: "keywords", content: "ремонт как в Pinterest, ремонт квартиры Белград, интерьер под ключ, ремонт Нови-Сад, референсы Pinterest, NOVA" },
      { name: "robots", content: "index, follow, max-image-preview:large" },
      { property: "og:title", content: "Ремонт как в Pinterest — NOVA" },
      { property: "og:description", content: "Соберём референсы и сделаем квартиру как на картинке. Белград и Нови-Сад." },
      { property: "og:url", content: `${origin}/pinterest` },
      { property: "og:image", content: `${origin}/og-nova.jpg` },
      { property: "og:locale", content: "ru_RU" },
      { property: "og:site_name", content: "NOVA" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [
      { rel: "canonical", href: `${origin}/pinterest` },
      { rel: "alternate", hrefLang: "ru", href: `${origin}/pinterest` },
      { rel: "alternate", hrefLang: "en", href: `${origin}/en/pinterest` },
      { rel: "alternate", hrefLang: "sr", href: `${origin}/sr/pinterest` },
      { rel: "alternate", hrefLang: "x-default", href: `${origin}/pinterest` },
    ],
  }),
});
