import { useEffect } from "react";
import { ArrowUpRight, Calculator } from "lucide-react";
import { Contacts } from "@/components/renova/contacts";
import { commercialPath, type CommercialKind } from "@/data/commercial-paths";
import { photoCreditLabel } from "@/data/photo-credits";
import { serviceCard, serviceIds, serviceNav, servicePath, servicesHubPath, servicesLabel } from "@/data/service-paths";
import { servicesHubCopy } from "@/data/services-hub";
import { serviceUi } from "@/data/service-ui";
import type { Lang } from "@/data/site";

const langs: Lang[] = ["ru", "en", "sr"];
const homeOf: Record<Lang, string> = { ru: "/", en: "/en", sr: "/sr" };

export function ServicesHub({
  lang,
  commercial,
}: {
  lang: Lang;
  commercial: { kind: CommercialKind; label: string }[];
}) {
  const copy = servicesHubCopy[lang];
  const ui = serviceUi[lang];

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  return (
    <div className="min-h-screen bg-paper text-ink">
      <header className="sticky top-0 z-40 border-b border-line/80 bg-paper/90 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-2 px-3 min-[360px]:gap-3 min-[360px]:px-5">
          <a href={homeOf[lang]} className="flex shrink-0 items-center gap-2">
            <span className="grid size-8 place-items-center rounded-full bg-ink font-display text-sm font-bold text-cream">N</span>
            <span className="font-display text-lg font-bold tracking-tight">NOVA</span>
          </a>
          <div
            className="flex h-11 shrink-0 items-center rounded-full border border-line p-0.5 text-xs font-bold min-[360px]:p-1"
            role="group"
            aria-label={lang === "en" ? "Language" : lang === "sr" ? "Jezik" : "Язык"}
          >
            {langs.map((code) => (
              <a
                key={code}
                href={servicesHubPath(code)}
                hrefLang={code}
                className={`grid h-9 place-items-center rounded-full px-2 uppercase min-[360px]:px-2.5 ${lang === code ? "bg-ink text-cream" : "text-muted"}`}
                aria-current={lang === code ? "page" : undefined}
              >
                {code}
              </a>
            ))}
          </div>
        </div>
      </header>

      <main>
        <section className="mx-auto max-w-6xl px-5 pb-10 pt-6 lg:pt-10">
          <nav aria-label={lang === "en" ? "Breadcrumbs" : lang === "sr" ? "Putanja" : "Хлебные крошки"} className="text-sm text-muted">
            <ol className="flex flex-wrap items-center gap-x-2 gap-y-1">
              <li>
                <a href={homeOf[lang]} className="hover:text-ink">
                  {ui.home}
                </a>
              </li>
              <li aria-hidden="true">/</li>
              <li aria-current="page" className="text-ink">
                {servicesLabel[lang]}
              </li>
            </ol>
          </nav>
          <p className="mt-6 text-sm font-semibold uppercase tracking-widest text-copper-text">{copy.kicker}</p>
          <h1 className="mt-4 font-display text-[clamp(1.9rem,8vw,2.6rem)] font-extrabold leading-[1.02] tracking-tight break-words sm:text-5xl">{copy.h1}</h1>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-muted">{copy.lead}</p>
        </section>

        <section className="mx-auto max-w-6xl px-5 pb-12">
          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {serviceIds.map((id) => (
              <li key={id}>
                <a href={servicePath(lang, id)} className="flex h-full flex-col rounded-card border border-line bg-cream p-5 transition-colors hover:border-ink">
                  <h2 className="font-display text-xl font-bold leading-tight break-words">{serviceNav[id][lang]}</h2>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-muted">{serviceCard[id].summary[lang]}</p>
                  <p className="mt-4 font-display text-lg font-bold">{serviceCard[id].price[lang]}</p>
                  <span className="mt-3 inline-flex items-center gap-1 text-sm font-semibold text-copper-text">
                    {copy.open}
                    <ArrowUpRight className="size-4" aria-hidden="true" />
                  </span>
                </a>
              </li>
            ))}
          </ul>
          <p className="mt-4 text-sm text-muted">{copy.priceNote}</p>
          <a href={commercialPath(lang)} className="mt-2 inline-flex min-h-11 items-center gap-1 text-sm font-semibold text-copper-text">
            {ui.commercial}
            <ArrowUpRight className="size-4" aria-hidden="true" />
          </a>
          <ul className="mt-1 flex flex-wrap gap-2" aria-label={ui.commercial}>
            {commercial.map(({ kind, label }) => (
              <li key={kind}>
                <a
                  href={commercialPath(lang, kind)}
                  className="inline-flex min-h-11 items-center rounded-full border border-line bg-cream px-4 text-sm font-semibold transition-colors hover:border-ink"
                >
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </section>

        <section className="border-y border-line bg-sand/60">
          <div className="mx-auto flex max-w-6xl flex-col gap-6 px-5 py-12 md:flex-row md:items-center md:justify-between">
            <div className="max-w-2xl">
              <h2 className="font-display text-2xl font-bold break-words sm:text-3xl">{copy.ctaTitle}</h2>
              <p className="mt-3 text-muted">{copy.ctaText}</p>
            </div>
            <div className="flex flex-wrap gap-3">
              <a href={`${homeOf[lang]}#estimate`} className="inline-flex h-12 items-center gap-2 rounded-full bg-copper px-5 font-semibold text-cream">
                <Calculator className="size-4" aria-hidden="true" />
                {copy.ctaCalc}
              </a>
              <a href={`${homeOf[lang]}#request`} className="inline-flex h-12 items-center rounded-full border border-ink px-5 font-semibold">
                {copy.ctaRequest}
              </a>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-line">
        <div className="mx-auto flex max-w-6xl flex-col gap-4 px-5 py-8 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <a href={homeOf[lang]} className="font-display font-bold">
              NOVA
            </a>
            <p className="text-sm text-muted">{ui.footer}</p>
            <p className="mt-1 text-xs text-muted">
              <a href="https://unsplash.com/?utm_source=nova&utm_medium=referral" rel="noopener" className="inline-block py-2 underline underline-offset-2">
                {photoCreditLabel[lang]}
              </a>
            </p>
          </div>
          <Contacts />
        </div>
      </footer>
    </div>
  );
}
