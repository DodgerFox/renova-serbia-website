import type { Lang } from "@/data/site";

/** Service landings (one city + one job each). Kept tiny so the home page, footer and articles can link without pulling the copy. */
export const serviceIds = ["bathroom-belgrade", "apartment-novi-sad"] as const;
export type ServiceId = (typeof serviceIds)[number];

export const servicePath = (lang: Lang, id: ServiceId) => (lang === "ru" ? `/services/${id}` : `/${lang}/services/${id}`);

export const isServiceId = (value: string): value is ServiceId => (serviceIds as readonly string[]).includes(value);

/** Short link labels (footer, chips, article CTA). */
export const serviceNav: Record<ServiceId, Record<Lang, string>> = {
  "bathroom-belgrade": {
    ru: "Ремонт ванной в Белграде",
    en: "Bathroom renovation in Belgrade",
    sr: "Renoviranje kupatila u Beogradu",
  },
  "apartment-novi-sad": {
    ru: "Ремонт квартиры в Нови-Саде",
    en: "Apartment renovation in Novi Sad",
    sr: "Renoviranje stana u Novom Sadu",
  },
};
