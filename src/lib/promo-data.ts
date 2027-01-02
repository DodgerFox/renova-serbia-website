import { createServerFn } from "@tanstack/react-start";

const keys = ["pinterest-ru", "pinterest-en", "pinterest-sr", "referral-ru", "referral-en", "referral-sr"] as const;
type Key = (typeof keys)[number];

export const getPromoHead = createServerFn({ method: "GET" })
  .validator((input: unknown): Key => {
    if (typeof input === "string" && (keys as readonly string[]).includes(input)) return input as Key;
    throw new Error("Unknown landing page");
  })
  .handler(async ({ data }) => {
    const { promoHeads } = await import("@/data/promo-heads");
    return promoHeads[data];
  });
