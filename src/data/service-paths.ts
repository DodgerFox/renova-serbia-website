import type { Lang } from "@/data/site";

/** Service landings (one city + one job each). Kept tiny so the home page, footer and articles can link without pulling the copy. */
export const serviceIds = [
  "bathroom-belgrade",
  "apartment-novi-sad",
  "tiling-belgrade",
  "painting-belgrade",
  "electrical-belgrade",
  "kitchen-belgrade",
  "cosmetic-belgrade",
] as const;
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
  "tiling-belgrade": {
    ru: "Укладка плитки в Белграде",
    en: "Tiling in Belgrade",
    sr: "Postavljanje pločica u Beogradu",
  },
  "painting-belgrade": {
    ru: "Покраска и шпаклёвка в Белграде",
    en: "Painting and plastering in Belgrade",
    sr: "Gletovanje i krečenje u Beogradu",
  },
  "electrical-belgrade": {
    ru: "Электрика в квартире в Белграде",
    en: "Electrical rewiring in Belgrade",
    sr: "Elektroinstalacije u Beogradu",
  },
  "kitchen-belgrade": {
    ru: "Ремонт кухни в Белграде",
    en: "Kitchen renovation in Belgrade",
    sr: "Renoviranje kuhinje u Beogradu",
  },
  "cosmetic-belgrade": {
    ru: "Косметический ремонт в Белграде",
    en: "Cosmetic renovation in Belgrade",
    sr: "Kozmetičko renoviranje u Beogradu",
  },
};

export const servicesLabel: Record<Lang, string> = { ru: "Услуги", en: "Services", sr: "Usluge" };
