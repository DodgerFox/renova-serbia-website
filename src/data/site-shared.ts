// Small values shared by many pages. Kept separate from site.ts so these pages
// don't ship all of the home page copy to the browser.
import type { Lang } from "./site";

export const PHONE_E164 = "381637550611";
export const PHONE_DISPLAY = "+381 63 755 06 11";
export const TELEGRAM_URL = "https://t.me/alekseichernovv";
export const TELEGRAM_LABEL = "@alekseichernovv";
export const VIBER_URL = "viber://chat?number=%2B381637550611";
export const EMAIL = "alekseichernovofficial@gmail.com";

type L = Record<Lang, string>;

const t = (ru: string, en: string, sr: string): L => ({ ru, en, sr });

export type JobKind = "cosmetic" | "turnkey" | "bath" | "kitchen";

export const jobKinds: { id: JobKind; low: number; high: number; label: L; hint: L }[] = [
  { id: "cosmetic", low: 30, high: 55, label: t("Косметика", "Refresh", "Osveženje"), hint: t("Покраска и пол, без переноса инженерии", "Paint and floors, no services moved", "Krečenje i pod, bez pomeranja instalacija") },
  { id: "turnkey", low: 250, high: 400, label: t("Под ключ", "Turnkey", "Ključ u ruke"), hint: t("Демонтаж, инженерия и чистовая, сумма за м²", "Strip-out, services and finish, per m²", "Rušenje, instalacije i završnica, po m²") },
  { id: "bath", low: 180, high: 280, label: t("Санузел", "Bathroom", "Kupatilo"), hint: t("Гидроизоляция, плитка, сантехника — за м²", "Tanking, tile, plumbing — per m²", "Hidroizolacija, pločice, vodovod — po m²") },
  { id: "kitchen", low: 50, high: 90, label: t("Кухня", "Kitchen", "Kuhinja"), hint: t("Фартук, пол, электрика. Мебель не входит", "Splashback, floor, electrics. Furniture excluded", "Keramička traka, pod, elektrika. Nameštaj nije uračunat") },
];

export const contactCopy = {
  ru: {
    title: "Как связаться",
    lead: "Выберите удобный способ. Если текст заявки уже есть, он подставится в сообщение.",
    button: "Связь",
    phone: "Позвонить",
    whatsapp: "WhatsApp",
    telegram: "Telegram",
    viber: "Viber",
    email: "Почта",
    close: "Закрыть",
  },
  en: {
    title: "How to reach us",
    lead: "Pick a channel. If you already wrote a message, it goes with you.",
    button: "Contact",
    phone: "Call",
    whatsapp: "WhatsApp",
    telegram: "Telegram",
    viber: "Viber",
    email: "Email",
    close: "Close",
  },
  sr: {
    title: "Kako da nas kontaktirate",
    lead: "Izaberite način. Ako je tekst već napisan, ide uz poruku.",
    button: "Kontakt",
    phone: "Poziv",
    whatsapp: "WhatsApp",
    telegram: "Telegram",
    viber: "Viber",
    email: "Mejl",
    close: "Zatvori",
  },
} as const;

