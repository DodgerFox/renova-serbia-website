import { photoCreditLabel } from "@/data/photo-credits";
import { useEffect, useState } from "react";
import { ArrowUpRight, Check, Phone } from "lucide-react";
import { CommercialEstimator } from "@/components/renova/commercial-estimate";
import { ContactModal, Contacts } from "@/components/renova/contacts";
import { Request, type RequestKinds } from "@/components/renova/request";
import type { CommercialUi, LandingCopy } from "@/data/commercial";
import { commercialKinds, commercialPath, type CommercialKind, type LandingId } from "@/data/commercial-paths";
import { heroSizes, srcSet } from "@/data/landing-images";
import { categories, getArticlePath, type ArticleCardView } from "@/data/journal";
import type { Lang } from "@/data/site";
import { contactCopy } from "@/data/site-shared";

const langs: Lang[] = ["ru", "en", "sr"];
const homeOf: Record<Lang, string> = { ru: "/", en: "/en", sr: "/sr" };
const sectionTitle = "font-display text-[clamp(1.75rem,7vw,2.25rem)] font-bold leading-tight break-words";

export type CommercialView = {
  copy: LandingCopy;
  ui: CommercialUi;
  kindCards: Record<CommercialKind, { nav: string; image: string; lead: string }>;
};

export function CommercialLanding({
  lang,
  id,
  articles,
  view,
}: {
  lang: Lang;
  id: LandingId;
  articles: ArticleCardView[];
  view: CommercialView;
}) {
  const { copy, ui, kindCards } = view;
  const [contactOpen, setContactOpen] = useState(false);
  const [savedQuote, setSavedQuote] = useState<string | null>(null);

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  const kinds: RequestKinds = {
    label: ui.kindLabel,
    options: (["cafe", "restaurant", "office", "retail", "other"] as const).map((key) => ({ id: key, label: ui.kinds[key] })),
    initial: id === "hub" ? "" : id,
  };
  const others = commercialKinds.filter((kind) => kind !== id);

  return (
    <div className="min-h-screen bg-paper text-ink">
      <header className="sticky top-0 z-40 border-b border-line/80 bg-paper/90 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-2 px-3 min-[360px]:gap-3 min-[360px]:px-5">
          <a href={homeOf[lang]} className="flex shrink-0 items-center gap-2">
            <span className="grid size-8 place-items-center rounded-full bg-ink font-display text-sm font-bold text-cream">N</span>
            <span className="font-display text-lg font-bold tracking-tight">NOVA</span>
          </a>
          <nav className="hidden items-center gap-5 text-sm text-muted lg:flex" aria-label={ui.hub}>
            {(["hub", ...commercialKinds] as const).map((key) => (
              <a
                key={key}
                href={commercialPath(lang, key)}
                aria-current={key === id ? "page" : undefined}
                className={key === id ? "font-semibold text-ink" : "transition-colors hover:text-ink"}
              >
                {key === "hub" ? ui.hub : kindCards[key].nav}
              </a>
            ))}
          </nav>
          <div className="flex items-center gap-1.5 min-[360px]:gap-2">
            <div
              className="flex h-11 shrink-0 items-center rounded-full border border-line p-0.5 text-xs font-bold min-[360px]:p-1"
              role="group"
              aria-label={lang === "en" ? "Language" : lang === "sr" ? "Jezik" : "Язык"}
            >
              {langs.map((code) => (
                <a
                  key={code}
                  href={commercialPath(code, id)}
                  hrefLang={code}
                  className={`grid h-9 place-items-center rounded-full px-2 uppercase min-[360px]:px-2.5 ${lang === code ? "bg-ink text-cream" : "text-muted"}`}
                  aria-current={lang === code ? "page" : undefined}
                >
                  {code}
                </a>
              ))}
            </div>
            <button
              type="button"
              onClick={() => setContactOpen(true)}
              aria-label={contactCopy[lang].button}
              className="grid size-11 shrink-0 place-items-center rounded-full bg-ink text-sm font-semibold text-cream sm:inline-flex sm:w-auto sm:items-center sm:gap-2 sm:px-4"
            >
              <Phone className="size-4" aria-hidden="true" />
              <span className="hidden sm:inline">{contactCopy[lang].button}</span>
            </button>
          </div>
        </div>
      </header>

      <main>
        <section className="mx-auto grid max-w-6xl gap-10 px-5 pb-14 pt-6 lg:grid-cols-12 lg:pt-10">
          <nav aria-label={lang === "en" ? "Breadcrumbs" : lang === "sr" ? "Putanja" : "Хлебные крошки"} className="text-sm text-muted lg:col-span-12">
            <ol className="flex flex-wrap items-center gap-x-2 gap-y-1">
              <li>
                <a href={homeOf[lang]} className="hover:text-ink">
                  {ui.home}
                </a>
              </li>
              <li aria-hidden="true">/</li>
              <li>
                {id === "hub" ? (
                  <span aria-current="page" className="text-ink">
                    {ui.hub}
                  </span>
                ) : (
                  <a href={commercialPath(lang)} className="hover:text-ink">
                    {ui.hub}
                  </a>
                )}
              </li>
              {id !== "hub" ? (
                <>
                  <li aria-hidden="true">/</li>
                  <li aria-current="page" className="text-ink">
                    {copy.nav}
                  </li>
                </>
              ) : null}
            </ol>
          </nav>
          <div className="min-w-0 lg:col-span-6">
            <p className="text-sm font-semibold uppercase tracking-widest text-copper-text">{copy.kicker}</p>
            <h1 className="mt-4 max-w-full font-display text-[clamp(1.7rem,8.5vw,2.35rem)] font-extrabold leading-[1.02] tracking-tight text-balance break-words hyphens-auto sm:text-5xl lg:text-[2.6rem] xl:text-5xl">
              {copy.h1}
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted">{copy.lead}</p>
            <ul className="mt-6 grid gap-2">
              {copy.points.map((point) => (
                <li key={point} className="flex items-start gap-3 text-sm font-semibold">
                  <Check className="mt-0.5 size-4 shrink-0 text-copper-text" aria-hidden="true" />
                  {point}
                </li>
              ))}
            </ul>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href="#request" className="inline-flex h-12 items-center gap-2 rounded-full bg-copper px-5 font-semibold text-cream">
                {ui.ctaPrimary}
                <ArrowUpRight className="size-4" aria-hidden="true" />
              </a>
              <button
                type="button"
                onClick={() => setContactOpen(true)}
                className="inline-flex h-12 items-center rounded-full border border-ink px-5 font-semibold"
              >
                {ui.ctaSecondary}
              </button>
            </div>
            <a href="#estimator" className="mt-3 inline-flex min-h-11 items-center gap-1 text-sm font-semibold text-copper-text">
              {ui.ctaCalc}
              <ArrowUpRight className="size-4" aria-hidden="true" />
            </a>
          </div>
          <div className="min-w-0 lg:col-span-6">
            <img
              src={copy.image}
              srcSet={srcSet(copy.image)}
              sizes={heroSizes}
              alt={copy.imageAlt}
              width={1280}
              height={720}
              fetchPriority="high"
              decoding="async"
              className="aspect-video w-full rounded-card object-cover"
            />
          </div>
        </section>

        {id === "hub" ? (
          <section className="border-y border-line bg-cream">
            <div className="mx-auto max-w-6xl px-5 py-16">
              <h2 className={sectionTitle}>{ui.typesTitle}</h2>
              <p className="mt-3 max-w-xl text-muted">{ui.typesLead}</p>
              <ul className="mt-10 grid gap-4 md:grid-cols-3">
                {commercialKinds.map((kind) => {
                  const item = kindCards[kind];
                  return (
                    <li key={kind}>
                      <a href={commercialPath(lang, kind)} className="flex h-full flex-col rounded-card border border-line bg-paper p-5 transition-colors hover:border-ink">
                        <img
                          src={item.image.replace(/\.webp$/, "-640.webp")}
                          alt=""
                          width={640}
                          height={360}
                          loading="lazy"
                          decoding="async"
                          className="aspect-video w-full rounded-2xl object-cover"
                        />
                        <h3 className="mt-4 font-display text-2xl font-bold break-words">{item.nav}</h3>
                        <p className="mt-2 flex-1 text-sm leading-relaxed text-muted">{item.lead}</p>
                        <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-copper-text">
                          {ui.open}
                          <ArrowUpRight className="size-4" aria-hidden="true" />
                        </span>
                      </a>
                    </li>
                  );
                })}
              </ul>
              <div className="mt-6 rounded-card border border-line bg-paper p-5 sm:p-6">
                <h3 className="font-display text-2xl font-bold break-words">{ui.retailTitle}</h3>
                <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted">{ui.retailText}</p>
                <ul className="mt-4 grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
                  {ui.retail.map((line) => (
                    <li key={line} className="flex items-start gap-3 text-sm">
                      <Check className="mt-0.5 size-4 shrink-0 text-copper-text" aria-hidden="true" />
                      {line}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </section>
        ) : null}

        <section className="mx-auto max-w-6xl px-5 py-16">
          <h2 className={`max-w-2xl ${sectionTitle}`}>{copy.painsTitle}</h2>
          <p className="mt-3 max-w-xl text-muted">{copy.painsLead}</p>
          <ul className="mt-10 grid gap-4 sm:grid-cols-2">
            {copy.pains.map(([title, text], index) => (
              <li key={title} className="rounded-card border border-line bg-cream p-5">
                <span className="font-display text-sm font-bold text-copper-text">{String(index + 1).padStart(2, "0")}</span>
                <h3 className="mt-2 font-display text-xl font-bold break-words">{title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{text}</p>
              </li>
            ))}
          </ul>
        </section>

        <section className="border-y border-line bg-cream">
          <div className="mx-auto grid max-w-6xl gap-8 px-5 py-16 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <h2 className={sectionTitle}>{copy.scopeTitle}</h2>
              <p className="mt-3 text-muted">{copy.scopeLead}</p>
              <a href={`${homeOf[lang]}#services`} className="mt-4 inline-flex min-h-11 items-center gap-1 text-sm font-semibold text-copper-text">
                {ui.ratesLink}
                <ArrowUpRight className="size-4" aria-hidden="true" />
              </a>
            </div>
            <ul className="grid gap-x-6 gap-y-3 sm:grid-cols-2 lg:col-span-8">
              {copy.scope.map((line) => (
                <li key={line} className="flex items-start gap-3 border-b border-line pb-3">
                  <Check className="mt-1 size-4 shrink-0 text-copper-text" aria-hidden="true" />
                  {line}
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="mx-auto max-w-6xl px-5 py-16">
          <h2 className={sectionTitle}>{copy.stepsTitle}</h2>
          <ol className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {copy.steps.map(([title, text], index) => (
              <li key={title} className="rounded-card border border-line bg-cream p-5">
                <span className="font-display text-sm font-bold text-copper-text">{String(index + 1).padStart(2, "0")}</span>
                <h3 className="mt-3 font-display text-xl font-bold break-words hyphens-auto">{title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{text}</p>
              </li>
            ))}
          </ol>
        </section>

        <section className="bg-ink text-cream">
          <div className="mx-auto grid max-w-6xl gap-8 px-5 py-16 lg:grid-cols-2">
            <div>
              <h2 className={sectionTitle}>{copy.priceTitle}</h2>
              <p className="mt-3 max-w-md text-sand">{copy.priceLead}</p>
              <div className="mt-8 flex flex-wrap gap-3">
                <a href="#request" className="inline-flex h-12 items-center gap-2 rounded-full bg-cream px-5 font-semibold text-ink">
                  {ui.ctaPrimary}
                  <ArrowUpRight className="size-4" aria-hidden="true" />
                </a>
                <button
                  type="button"
                  onClick={() => setContactOpen(true)}
                  className="inline-flex h-12 items-center rounded-full border border-cream px-5 font-semibold"
                >
                  {ui.ctaCall}
                </button>
              </div>
            </div>
            <ul className="grid gap-3">
              {copy.price.map((line) => (
                <li key={line} className="flex items-start gap-3 border-b border-cream/20 pb-3">
                  <Check className="mt-1 size-4 shrink-0 text-sand" aria-hidden="true" />
                  {line}
                </li>
              ))}
            </ul>
          </div>
        </section>

        <CommercialEstimator
          lang={lang}
          id={id}
          onLock={(text) => {
            setSavedQuote(text);
            window.setTimeout(() => document.getElementById("request")?.scrollIntoView({ behavior: "smooth", block: "start" }), 40);
          }}
        />

        <section className="mx-auto max-w-6xl px-5 py-16">
          <h2 className={sectionTitle}>{ui.trustTitle}</h2>
          <p className="mt-3 max-w-xl text-muted">{ui.trustLead}</p>
          <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {ui.trust.map(([title, text]) => (
              <li key={title} className="rounded-card border border-line bg-cream p-5">
                <h3 className="flex items-start gap-2 font-display text-lg font-bold break-words">
                  <Check className="mt-1 size-4 shrink-0 text-copper-text" aria-hidden="true" />
                  {title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{text}</p>
              </li>
            ))}
          </ul>
        </section>

        <section className="border-t border-line">
          <div className="mx-auto max-w-6xl px-5 py-16">
            <h2 className={sectionTitle}>{ui.faqTitle}</h2>
            <div className="mt-8 divide-y divide-line border-y border-line">
              {copy.faq.map(([q, a]) => (
                <details key={q} className="group py-4">
                  <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-4 font-display text-lg font-bold">
                    {q}
                    <span className="text-copper-text group-open:rotate-45" aria-hidden="true">
                      +
                    </span>
                  </summary>
                  <p className="max-w-2xl pt-3 text-muted">{a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        {articles.length ? (
          <section className="mx-auto max-w-6xl px-5 pb-16">
            <h2 className={sectionTitle}>{ui.articlesTitle}</h2>
            <p className="mt-3 max-w-xl text-muted">{ui.articlesLead}</p>
            <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {articles.map((item) => (
                <li key={item.slug}>
                  <a href={getArticlePath(item, lang)} className="flex h-full flex-col rounded-card border border-line bg-cream p-5">
                    <p className="text-sm font-semibold text-copper-text">{categories.find((category) => category.id === item.category)?.title[lang]}</p>
                    <h3 className="mt-2 flex-1 font-display text-lg font-bold leading-tight break-words">{item.title}</h3>
                    <p className="mt-4 text-sm font-semibold">{ui.read}</p>
                  </a>
                </li>
              ))}
            </ul>
          </section>
        ) : null}

        {id !== "hub" ? (
          <section className="mx-auto max-w-6xl px-5 pb-16">
            <h2 className="font-display text-2xl font-bold">{ui.otherTitle}</h2>
            <div className="mt-4 flex flex-wrap gap-2">
              {others.map((kind) => (
                <a key={kind} href={commercialPath(lang, kind)} className="inline-flex h-11 items-center rounded-full border border-line bg-cream px-4 text-sm font-semibold">
                  {kindCards[kind].nav}
                </a>
              ))}
              <a href={commercialPath(lang)} className="inline-flex h-11 items-center rounded-full border border-line bg-cream px-4 text-sm font-semibold">
                {ui.kinds.retail}
              </a>
            </div>
          </section>
        ) : null}

        <Request lang={lang} quote={savedQuote} title={copy.formTitle} lead={copy.formLead} notePh={copy.notePh} kinds={kinds} />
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

      <div className="fixed inset-x-0 bottom-0 z-30 border-t border-line bg-paper/95 p-3 backdrop-blur sm:hidden">
        <div className="grid grid-cols-2 gap-2">
          <button
            type="button"
            onClick={() => setContactOpen(true)}
            className="grid h-12 place-items-center rounded-full border border-ink text-sm font-semibold"
          >
            {ui.mobileContact}
          </button>
          <a href="#request" className="grid h-12 place-items-center rounded-full bg-copper text-sm font-semibold text-cream">
            {ui.mobileRequest}
          </a>
        </div>
      </div>
      <div className="h-20 sm:hidden" />
      {contactOpen ? <ContactModal lang={lang} message={contactText(lang, copy.serviceName)} onClose={() => setContactOpen(false)} /> : null}
    </div>
  );
}

function contactText(lang: Lang, topic: string) {
  if (lang === "en") return `Hello! Writing from the NOVA site about: ${topic.toLowerCase()}.`;
  if (lang === "sr") return `Zdravo! Pišem sa sajta NOVA: ${topic.toLowerCase()}.`;
  return `Здравствуйте! Пишу с сайта NOVA: ${topic.toLowerCase()}.`;
}
