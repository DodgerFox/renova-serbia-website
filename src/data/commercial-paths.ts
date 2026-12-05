import type { Lang } from "@/data/site";

/** Commercial landings: a hub plus one page per business type. Kept tiny so the home page can link without pulling the copy. */
export const commercialKinds = ["cafe", "restaurant", "office", "shop", "salon", "clinic"] as const;
export type CommercialKind = (typeof commercialKinds)[number];
export type LandingId = "hub" | CommercialKind;

export const commercialPath = (lang: Lang, id: LandingId = "hub") => {
  const base = lang === "ru" ? "/commercial" : `/${lang}/commercial`;
  return id === "hub" ? base : `${base}/${id}`;
};

export const isCommercialKind = (value: string): value is CommercialKind =>
  (commercialKinds as readonly string[]).includes(value);

export const commercialNav: Record<Lang, string> = {
  ru: "Коммерция",
  en: "Commercial",
  sr: "Lokali",
};

export const commercialMore: Record<Lang, string> = {
  ru: "Ремонт коммерческих помещений",
  en: "Commercial fit-outs",
  sr: "Renoviranje lokala",
};
