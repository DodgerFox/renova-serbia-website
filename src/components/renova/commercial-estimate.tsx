import { useMemo, useState } from "react";
import { ArrowUpRight, Ruler } from "lucide-react";
import { estimateCopy, type EstimateCopy } from "@/data/commercial-estimate-copy";
import {
  areaRange,
  commercialEstimate,
  money,
  optionDefs,
  optionsFor,
  scenarios,
  scopeJob,
  scopeRatesByKind,
  type OptId,
  type Picks,
  type Scenario,
  type Scope,
} from "@/data/commercial-estimate";
import type { LandingId } from "@/data/commercial-paths";
import type { Lang } from "@/data/site";
import { jobKinds } from "@/data/site-shared";

const sectionTitle = "font-display text-[clamp(1.75rem,7vw,2.25rem)] font-bold leading-tight break-words";

function optText(copy: EstimateCopy, opt: OptId, id: LandingId) {
  return copy.opts[`${opt}:${id}`] ?? copy.opts[opt];
}

function rangeText(low: number, high: number) {
  return `${low}–${high}`;
}

export function CommercialEstimator({ lang, id, onLock }: { lang: Lang; id: LandingId; onLock: (quote: string) => void }) {
  const copy = estimateCopy[lang];
  const range = areaRange[id];
  const [area, setArea] = useState(range.start);
  const [scope, setScope] = useState<Scope>("full");
  const [picks, setPicks] = useState<Picks>({});
  const rates = scopeRatesByKind[id];
  const result = useMemo(() => commercialEstimate(area, scope, picks, id), [area, scope, picks, id]);
  const options = optionsFor[id].filter((opt) => !(optionDefs[opt].refreshOnly && scope === "full"));
  const noun = copy.nouns[id];
  const scopeLabel = (value: Scope) => jobKinds.find((item) => item.id === scopeJob[value])!.label[lang];

  function toggle(opt: OptId, on: boolean) {
    setPicks((prev) => {
      const next = { ...prev };
      if (on) next[opt] = optionDefs[opt].unit === "area" ? 1 : optionDefs[opt].start;
      else delete next[opt];
      return next;
    });
  }

  function apply(item: Scenario) {
    setArea(item.area);
    setScope(item.scope);
    setPicks(item.picks);
    document.getElementById("estimator")?.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  function lineTitle(line: (typeof result.lines)[number]) {
    if (line.id === "base") return `${scopeLabel(scope)}, ${line.qty} ${copy.m2}`;
    const def = optionDefs[line.id];
    const title = optText(copy, line.id, id).title;
    return def.unit === "area" ? title : `${title}, ${line.qty} ${copy.qty[def.unit]}`;
  }

  function quoteText() {
    const lines = result.lines.map((line) => `${lineTitle(line)}: ${money(Math.round(line.low / 100) * 100, lang)}–${money(Math.round(line.high / 100) * 100, lang)} €`);
    return [`${copy.quoteHead}: ${noun}, ${area} ${copy.m2}`, ...lines, `${copy.quoteTotal}: ${money(result.low, lang)}–${money(result.high, lang)} €`].join("\n");
  }

  return (
    <section id="estimator" className="scroll-mt-20 border-y border-line bg-sand/60">
      <div className="mx-auto max-w-6xl px-5 py-16">
        <p className="text-sm font-semibold uppercase tracking-widest text-copper-text">{copy.kicker}</p>
        <h2 className={`mt-3 max-w-2xl ${sectionTitle}`}>{copy.title}</h2>
        <p className="mt-3 max-w-xl text-muted">{copy.lead}</p>

        <div className="mt-10 grid gap-8 lg:grid-cols-2">
          <div className="min-w-0">
            <label className="block text-sm font-semibold" htmlFor="est-area">
              {copy.area}: <span className="tabular-nums">{area}</span> {copy.m2}
            </label>
            <input
              id="est-area"
              type="range"
              min={range.min}
              max={range.max}
              step={5}
              value={area}
              onChange={(event) => setArea(Number(event.target.value))}
              aria-valuetext={`${area} ${copy.m2}`}
              className="mt-3 h-8 w-full accent-copper"
            />
            <div className="flex justify-between text-xs text-muted tabular-nums">
              <span>{range.min}</span>
              <span>{range.max}</span>
            </div>

            <fieldset className="mt-6">
              <legend className="text-sm font-semibold">{copy.scope}</legend>
              <div className="mt-3 flex flex-wrap gap-2">
                {(["refresh", "full"] as const).map((value) => (
                  <button
                    key={value}
                    type="button"
                    aria-pressed={scope === value}
                    onClick={() => setScope(value)}
                    className={`h-11 rounded-full px-4 text-sm font-semibold ${scope === value ? "bg-ink text-cream" : "border border-line bg-cream"}`}
                  >
                    {scopeLabel(value)} · {rangeText(rates[value].low, rates[value].high)} {copy.rateUnit.area}
                  </button>
                ))}
              </div>
              <p className="mt-3 text-sm text-muted">{jobKinds.find((item) => item.id === scopeJob[scope])!.hint[lang]}</p>
            </fieldset>

            <fieldset className="mt-8">
              <legend className="text-sm font-semibold">{copy.extras}</legend>
              <p className="mt-1 text-sm text-muted">{copy.extrasLead}</p>
              <ul className="mt-3 divide-y divide-line border-y border-line">
                {options.map((opt) => {
                  const def = optionDefs[opt];
                  const text = optText(copy, opt, id);
                  const on = opt in picks;
                  const unit = def.unit === "area" ? "area" : def.unit;
                  return (
                    <li key={opt} className="grid grid-cols-[1.5rem_1fr_auto] items-center gap-3 py-3">
                      <input
                        id={`est-${opt}`}
                        type="checkbox"
                        className="size-6 accent-copper"
                        checked={on}
                        onChange={(event) => toggle(opt, event.target.checked)}
                      />
                      <label htmlFor={`est-${opt}`} className="min-w-0 cursor-pointer">
                        <span className="block font-semibold leading-snug">{text.title}</span>
                        <span className="mt-0.5 block text-sm text-muted">
                          {rangeText(def.low, def.high)} {copy.rateUnit[unit]}. {text.hint}
                        </span>
                      </label>
                      {def.unit !== "area" ? (
                        <span className="flex items-center gap-1">
                          <input
                            inputMode="numeric"
                            disabled={!on}
                            value={on ? String(picks[opt] ?? "") : ""}
                            placeholder="0"
                            aria-label={`${text.title}, ${copy.qty[def.unit]}`}
                            onChange={(event) => {
                              const value = Math.min(def.max, Number(event.target.value.replace(/\D/g, "").slice(0, 4)) || 0);
                              setPicks((prev) => ({ ...prev, [opt]: value }));
                            }}
                            className="h-11 w-16 rounded-xl border border-line bg-cream px-2 text-right font-medium tabular-nums disabled:opacity-40"
                          />
                          <span className="w-7 text-xs text-muted">{copy.qty[def.unit]}</span>
                        </span>
                      ) : (
                        <span />
                      )}
                    </li>
                  );
                })}
              </ul>
            </fieldset>
          </div>

          <div className="min-w-0">
            <div className="rounded-card bg-ink p-6 text-cream sm:p-8">
              <p className="flex items-center gap-2 text-sm text-sand">
                <Ruler className="size-4" aria-hidden="true" />
                {copy.resultLabel}
              </p>
              <p className="mt-5 font-display text-[clamp(1.75rem,8.5vw,3rem)] font-extrabold leading-none tabular-nums" aria-live="polite">
                <span className="whitespace-nowrap">{money(result.low, lang)}–</span> <span className="whitespace-nowrap">{money(result.high, lang)} €</span>
              </p>
              <p className="mt-3 text-sand">
                ≈ {result.perLow}–{result.perHigh} {copy.rateUnit.area} · {copy.perM2}
              </p>
              <p className="mt-1 text-sm text-sand">{copy.labourOnly}</p>

              <h3 className="mt-6 text-sm font-semibold text-sand">{copy.breakdown}</h3>
              <ul className="mt-2 divide-y divide-cream/15 text-sm">
                {result.lines.map((line) => (
                  <li key={line.id} className="flex items-start justify-between gap-4 py-2">
                    <span className="min-w-0 break-words">{lineTitle(line)}</span>
                    <span className="shrink-0 tabular-nums">
                      {money(Math.round(line.low / 100) * 100, lang)}–{money(Math.round(line.high / 100) * 100, lang)}
                    </span>
                  </li>
                ))}
              </ul>

              <button
                type="button"
                onClick={() => onLock(quoteText())}
                className="mt-6 inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-copper px-5 py-2 text-center font-semibold text-cream"
              >
                {copy.cta}
                <ArrowUpRight className="size-4 shrink-0" aria-hidden="true" />
              </button>
            </div>

            <div className="mt-4 rounded-card border border-line bg-cream p-5">
              <h3 className="font-display text-lg font-bold">{copy.disclaimerTitle}</h3>
              <ul className="mt-2 list-disc space-y-1.5 pl-5 text-sm leading-relaxed text-muted">
                {copy.disclaimer.map((line) => (
                  <li key={line}>{line}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <h3 className="mt-14 font-display text-2xl font-bold">{copy.examplesTitle}</h3>
        <p className="mt-2 max-w-xl text-sm text-muted">{copy.examplesLead}</p>
        <ul className="mt-6 grid gap-4 md:grid-cols-3">
          {scenarios[id].map((item, index) => {
            const out = commercialEstimate(item.area, item.scope, item.picks, id);
            const extras = (Object.keys(item.picks) as OptId[]).filter((opt) => !(optionDefs[opt].refreshOnly && item.scope === "full"));
            return (
              <li key={index} className="flex flex-col rounded-card border border-line bg-cream p-5">
                <p className="font-display text-xl font-bold leading-tight break-words">
                  {noun} {item.area} {copy.m2}
                </p>
                <p className="mt-1 text-sm font-semibold text-copper-text">{scopeLabel(item.scope)}</p>
                {extras.length ? (
                  <ul className="mt-3 list-disc space-y-1 pl-5 text-sm text-muted">
                    {extras.map((opt) => {
                      const def = optionDefs[opt];
                      const title = optText(copy, opt, id).title;
                      return <li key={opt}>{def.unit === "area" ? title : `${title}: ${item.picks[opt]} ${copy.qty[def.unit]}`}</li>;
                    })}
                  </ul>
                ) : null}
                <p className="mt-4 flex-1 font-display text-xl font-extrabold tabular-nums sm:text-2xl">
                  <span className="whitespace-nowrap">{money(out.low, lang)}–</span> <span className="whitespace-nowrap">{money(out.high, lang)} €</span>
                </p>
                <button
                  type="button"
                  onClick={() => apply(item)}
                  className="mt-3 inline-flex min-h-11 items-center gap-1 self-start text-sm font-semibold text-copper-text"
                >
                  {copy.apply}
                  <ArrowUpRight className="size-4" aria-hidden="true" />
                </button>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
