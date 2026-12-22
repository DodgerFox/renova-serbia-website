import { createFileRoute } from "@tanstack/react-router";
import { PinterestLanding } from "@/components/renova/pinterest";

export const Route = createFileRoute("/pinterest")({
  component: () => <PinterestLanding lang="ru" />,
  head: () => ({
    meta: [
      { title: "Ремонт как в Pinterest — NOVA" },
      { name: "description", content: "Соберём референсы с Pinterest, переведём в реальные материалы и сделаем квартиру как на картинке. Белград и Нови-Сад." },
    ],
  }),
});
