import type { Lang } from "@/data/site";
import { services } from "@/data/service-rates";
import type { LandingId } from "@/data/commercial-paths";

/**
 * Approximate labour for commercial fit-outs. Same numbers as the home page where it has them:
 *  - base per m² of floor: jobKinds "cosmetic" (refresh) and "turnkey" (full), as in the home Estimate;
 *  - drywall (06), ceilings (10), plumbing (03) + tile (08), tile and laminate (08): services rates from the home quote.
 * Market references (labour only, Serbia/Belgrade, checked 2026-12-05; kept here, not shown on the page):
 *  - extra power point / dedicated line, 25–40 EUR: https://mojakuca.rs/koliko-kosta-adaptacija-stana/ (25–40 EUR per point, labour);
 *    cross-check https://www.elektroniksistemi.rs/blog/elektro-instalacije/cena-elektro-radova-po-m2-2026 (dedicated circuit 2,500–5,000 RSD ≈ 21–43 EUR)
 *  - data point, 10–45 EUR: https://numiq.com/sr/gradjevinski-radovi/ugradnja-uticnica-i-prekidaca/ (data outlet rough-in 1,268 RSD, complete 5,283 RSD ≈ 11–45 EUR at ~117 RSD/EUR)
 *  - drywall partition 12–25 EUR/m², suspended ceiling 10–20 (Belgrade 12–24) EUR/m², labour: https://neradisam.rs/cene/gipsar (home rates 14–26 / 12–22 sit inside)
 *  - tiling labour 15–25 EUR/m² Belgrade: https://www.premiumkeramika.rs/cenovnik.html (home rate 25–40 is higher, kept for consistency)
 *  - whole-job sanity check, commercial fit-out 50–500 EUR/m²: https://www.adaptacijaprostora.com/adaptacija-poslovnih-prostora/ (home refresh 30–55 and full 250–400)
 * No commercial-specific timelines were found, so none are shown.
 */
const rate = (id: string) => {
  const item = services.find((s) => s.n === id)!;
  return { low: item.low, high: item.high };
};

export type Scope = "refresh" | "full";
export type OptId = "partitions" | "ceilings" | "wet" | "power" | "data" | "floor";

export const WALL_HEIGHT = 2.7;

/**
 * Labour for commercial fit-outs, by format. Cafés pay less than offices, restaurants more
 * because of the kitchen and wet rooms — but not the apartment turnkey band of 250–400.
 * Checked against what small operators in Belgrade actually take, 2026-12-05.
 * Extras still use the home trade rates (drywall, tile, points).
 */
export const scopeRatesByKind: Record<LandingId, Record<Scope, { low: number; high: number }>> = {
  cafe: { refresh: { low: 25, high: 40 }, full: { low: 130, high: 180 } },
  office: { refresh: { low: 30, high: 50 }, full: { low: 150, high: 220 } },
  restaurant: { refresh: { low: 90, high: 140 }, full: { low: 200, high: 280 } },
  shop: { refresh: { low: 25, high: 45 }, full: { low: 100, high: 160 } },
  salon: { refresh: { low: 30, high: 50 }, full: { low: 120, high: 190 } },
  clinic: { refresh: { low: 40, high: 60 }, full: { low: 160, high: 240 } },
  hub: { refresh: { low: 30, high: 50 }, full: { low: 150, high: 220 } },
};
export const scopeRates = scopeRatesByKind.hub;
export const scopeJob = { refresh: "cosmetic", full: "turnkey" } as const;

type OptDef = {
  low: number;
  high: number;
  /** What the quantity counts. "area" has no input: it follows the floor area. */
  unit: "m" | "m2" | "pcs" | "area";
  /** Default quantity when the option is switched on. */
  start: number;
  max: number;
  /** Only an extra on the refresh level; the full level already includes it. */
  refreshOnly?: boolean;
};

export const optionDefs: Record<OptId, OptDef> = {
  partitions: { ...rate("06"), unit: "m", start: 15, max: 200 },
  ceilings: { ...rate("10"), unit: "area", start: 0, max: 0 },
  wet: { low: rate("03").low + rate("08").low, high: rate("03").high + rate("08").high, unit: "m2", start: 8, max: 80 },
  power: { low: 25, high: 40, unit: "pcs", start: 6, max: 80 },
  data: { low: 10, high: 45, unit: "pcs", start: 10, max: 120 },
  floor: { ...rate("08"), unit: "area", start: 0, max: 0, refreshOnly: true },
};

export const optionsFor: Record<LandingId, OptId[]> = {
  hub: ["partitions", "ceilings", "wet", "power", "floor"],
  cafe: ["wet", "power", "ceilings", "partitions", "floor"],
  restaurant: ["wet", "power", "ceilings", "partitions", "floor"],
  office: ["partitions", "ceilings", "data", "power", "wet", "floor"],
  shop: ["partitions", "ceilings", "power", "floor"],
  salon: ["wet", "power", "ceilings", "partitions", "floor"],
  clinic: ["wet", "power", "partitions", "ceilings", "floor"],
};

export const areaRange: Record<LandingId, { min: number; max: number; start: number }> = {
  hub: { min: 15, max: 300, start: 80 },
  cafe: { min: 15, max: 200, start: 30 },
  restaurant: { min: 30, max: 400, start: 120 },
  office: { min: 20, max: 400, start: 100 },
  shop: { min: 20, max: 300, start: 50 },
  salon: { min: 15, max: 150, start: 35 },
  clinic: { min: 20, max: 200, start: 40 },
};

export type Picks = Partial<Record<OptId, number>>;
export type Scenario = { area: number; scope: Scope; picks: Picks };

export const scenarios: Record<LandingId, Scenario[]> = {
  hub: [
    { area: 50, scope: "refresh", picks: {} },
    { area: 80, scope: "full", picks: {} },
    { area: 80, scope: "full", picks: { partitions: 20, ceilings: 1 } },
  ],
  cafe: [
    { area: 30, scope: "refresh", picks: {} },
    { area: 30, scope: "full", picks: {} },
    { area: 40, scope: "full", picks: { wet: 8, power: 6, ceilings: 1 } },
  ],
  restaurant: [
    { area: 80, scope: "refresh", picks: {} },
    { area: 120, scope: "full", picks: {} },
    { area: 120, scope: "full", picks: { wet: 30, power: 15, ceilings: 1 } },
  ],
  office: [
    { area: 60, scope: "refresh", picks: { floor: 1 } },
    { area: 100, scope: "full", picks: { partitions: 30, data: 20 } },
    { area: 150, scope: "full", picks: { partitions: 50, ceilings: 1, data: 40 } },
  ],
  shop: [
    { area: 40, scope: "refresh", picks: {} },
    { area: 50, scope: "full", picks: {} },
    { area: 60, scope: "full", picks: { partitions: 12, ceilings: 1 } },
  ],
  salon: [
    { area: 25, scope: "refresh", picks: {} },
    { area: 35, scope: "full", picks: {} },
    { area: 40, scope: "full", picks: { wet: 10, power: 6 } },
  ],
  clinic: [
    { area: 30, scope: "refresh", picks: {} },
    { area: 40, scope: "full", picks: {} },
    { area: 50, scope: "full", picks: { wet: 8, partitions: 10, power: 6 } },
  ],
};

export type Line = { id: "base" | OptId; qty: number; low: number; high: number };

const round100 = (n: number) => Math.round(n / 100) * 100;

/** Labour range in EUR, rounded to 100. Lines are the exact (unrounded) parts. */
export function commercialEstimate(area: number, scope: Scope, picks: Picks, id: LandingId = "hub") {
  const base = scopeRatesByKind[id][scope];
  const lines: Line[] = [{ id: "base", qty: area, low: base.low * area, high: base.high * area }];
  for (const id of Object.keys(picks) as OptId[]) {
    const def = optionDefs[id];
    if (!def || (def.refreshOnly && scope === "full")) continue;
    const qty = def.unit === "area" ? area : Math.max(0, picks[id] ?? 0);
    if (qty <= 0) continue;
    const surface = id === "partitions" ? qty * WALL_HEIGHT : qty;
    lines.push({ id, qty, low: def.low * surface, high: def.high * surface });
  }
  const low = lines.reduce((sum, line) => sum + line.low, 0);
  const high = lines.reduce((sum, line) => sum + line.high, 0);
  return { lines, low: round100(low), high: round100(high), perLow: Math.round(low / area), perHigh: Math.round(high / area) };
}

export function money(n: number, lang: Lang) {
  return n.toString().replace(/\B(?=(\d{3})+(?!\d))/g, lang === "en" ? "," : "\u00a0");
}
