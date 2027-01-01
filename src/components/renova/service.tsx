import { useEffect, useState } from "react";
import { ArrowUpRight, Calculator, Check, Phone } from "lucide-react";
import { ContactModal, Contacts } from "@/components/renova/contacts";
import { Request } from "@/components/renova/request";
import { commercialPath } from "@/data/commercial-paths";
import { heroSizes, srcSet } from "@/data/landing-images";
import { categories, getArticlePath, photoSrcSet, type ArticleCardView } from "@/data/journal";
import { photoCreditLabel } from "@/data/photo-credits";
import { serviceIds, serviceNav, servicePath, servicesHubPath, servicesLabel, type ServiceId } from "@/data/service-paths";
import type { ServiceCopy } from "@/data/services";
import { serviceUi } from "@/data/service-ui";
import type { Lang } from "@/data/site";
import { contactCopy } from "@/data/site-shared";

const langs: Lang[] = ["ru", "en", "sr"];
const homeOf: Record<Lang, string> = { ru: "/", en: "/en", sr: "/sr" };
const sectionTitle = "font-display text-[clamp(1.75rem,7vw,2.25rem)] font-bold leading-tight break-words";

export function ServiceLanding({
  lang,
  id,
  articles,
  copy,
}: {
  lang: Lang;
  id: ServiceId;
  articles: ArticleCardView[];
  copy: ServiceCopy;
}) {
  const ui = serviceUi[lang];
  const [contactOpen, setContactOpen] = useState(false);
  const others = serviceIds.filter((item) => item !== id);
  const calcHref = `${homeOf[lang]}#estimate`;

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
          <div className="flex items-center gap-1.5 min-[360px]:gap-2">
            <div
              className="flex h-11 shrink-0 items-center rounded-full border border-line p-0.5 text-xs font-bold min-[360px]:p-1"
              role="group"
              aria-label={lang === "en" ? "Language" : lang === "sr" ? "Jezik" : "Язык"}
            >
              {langs.map((code) => (
                <a
                  key={code}
                  href={servicePath(code, id)}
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
                <a href={servicesHubPath(lang)} className="hover:text-ink">
                  {servicesLabel[lang]}
                </a>
              </li>
              <li aria-hidden="true">/</li>
              <li aria-current="page" className="text-ink">
                {serviceNav[id][lang]}
              </li>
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
            <a href={calcHref} className="mt-3 inline-flex min-h-11 items-center gap-1 text-sm font-semibold text-copper-text">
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

        <section className="bg-ink text-cream">
          <div className="mx-auto grid max-w-6xl gap-8 px-5 py-16 lg:grid-cols-2">
            <div className="min-w-0">
              <h2 className={sectionTitle}>{copy.priceTitle}</h2>
              <p className="mt-3 max-w-md text-sand">{copy.priceLead}</p>
              <p className="mt-6 max-w-md text-sm leading-relaxed text-sand">{copy.priceNote}</p>
              <div className="mt-8 flex flex-wrap gap-3">
                <a href="#request" className="inline-flex h-12 items-center gap-2 rounded-full bg-cream px-5 font-semibold text-ink">
                  {ui.ctaPrimary}
                  <ArrowUpRight className="size-4" aria-hidden="true" />
                </a>
                <a href={calcHref} className="inline-flex h-12 items-center gap-2 rounded-full border border-cream px-5 font-semibold">
                  <Calculator className="size-4" aria-hidden="true" />
                  {ui.calcButton}
                </a>
              </div>
            </div>
            <ul className="grid content-start gap-3">
              {copy.price.map(([label, value]) => (
                <li key={label} className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 border-b border-cream/20 pb-3">
                  <span className="min-w-0">{label}</span>
                  <span className="shrink-0 font-display font-bold">{value}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="mx-auto grid max-w-6xl gap-8 px-5 py-16 lg:grid-cols-12">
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
        </section>

        <section className="border-y border-line bg-cream">
          <div className="mx-auto max-w-6xl px-5 py-16">
            <h2 className={`max-w-2xl ${sectionTitle}`}>{copy.casesTitle}</h2>
            <ul className="mt-10 grid gap-4 sm:grid-cols-2">
              {copy.cases.map(([title, text], index) => (
                <li key={title} className="rounded-card border border-line bg-paper p-5">
                  <span className="font-display text-sm font-bold text-copper-text">{String(index + 1).padStart(2, "0")}</span>
                  <h3 className="mt-2 font-display text-xl font-bold break-words">{title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{text}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="mx-auto max-w-6xl px-5 py-16">
          <h2 className={sectionTitle}>{copy.stepsTitle}</h2>
          <p className="mt-3 max-w-2xl text-muted">{copy.stepsLead}</p>
          <ol className={`mt-10 grid gap-4 sm:grid-cols-2 ${copy.steps.length > 5 ? "lg:grid-cols-3" : "lg:grid-cols-5"}`}>
            {copy.steps.map(([title, text], index) => (
              <li key={title} className="rounded-card border border-line bg-cream p-5">
                <span className="font-display text-sm font-bold text-copper-text">{String(index + 1).padStart(2, "0")}</span>
                <h3 className="mt-3 font-display text-xl font-bold break-words hyphens-auto">{title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{text}</p>
              </li>
            ))}
          </ol>
        </section>

        <section className="border-y border-line bg-sand/60">
          <div className="mx-auto flex max-w-6xl flex-col gap-6 px-5 py-12 md:flex-row md:items-center md:justify-between">
            <div className="max-w-2xl">
              <h2 className="font-display text-2xl font-bold break-words sm:text-3xl">{ui.calcTitle}</h2>
              <p className="mt-3 text-muted">{ui.calcLead}</p>
            </div>
            <a href={calcHref} className="inline-flex h-12 shrink-0 items-center gap-2 self-start rounded-full bg-ink px-5 font-semibold text-cream md:self-auto">
              <Calculator className="size-4" aria-hidden="true" />
              {ui.calcButton}
            </a>
          </div>
        </section>

        <section className="mx-auto max-w-6xl px-5 py-16">
          <h2 className={sectionTitle}>{ui.trustTitle}</h2>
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
            <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {articles.map((item) => (
                <li key={item.slug}>
                  <a href={getArticlePath(item, lang)} className="flex h-full flex-col overflow-hidden rounded-card border border-line bg-cream">
                    <img
                      src={`${item.cover.src}-768.webp`}
                      srcSet={photoSrcSet(item.cover.src, [640, 768])}
                      sizes="(min-width: 1152px) 357px, (min-width: 1024px) calc(33vw - 27px), (min-width: 640px) calc(50vw - 28px), calc(100vw - 40px)"
                      alt={item.cover.alt}
                      width={768}
                      height={480}
                      loading="lazy"
                      decoding="async"
                      className="aspect-[16/10] w-full bg-line object-cover"
                    />
                    <div className="flex flex-1 flex-col p-5">
                      <p className="text-sm font-semibold text-copper-text">{categories.find((category) => category.id === item.category)?.title[lang]}</p>
                      <h3 className="mt-2 flex-1 font-display text-lg font-bold leading-tight break-words">{item.title}</h3>
                      <p className="mt-4 text-sm font-semibold">{ui.read}</p>
                    </div>
                  </a>
                </li>
              ))}
            </ul>
          </section>
        ) : null}

        <Request lang={lang} quote={null} title={copy.formTitle} lead={copy.formLead} notePh={copy.notePh} />

        <section className="mx-auto max-w-6xl px-5 py-12">
          <h2 className="font-display text-2xl font-bold">{ui.otherTitle}</h2>
          <div className="mt-4 flex flex-wrap gap-2">
            {others.map((key) => (
              <a key={key} href={servicePath(lang, key)} className="inline-flex min-h-11 items-center rounded-full border border-line bg-cream px-4 text-sm font-semibold">
                {serviceNav[key][lang]}
              </a>
            ))}
            <a href={servicesHubPath(lang)} className="inline-flex min-h-11 items-center rounded-full border border-ink bg-paper px-4 text-sm font-semibold">
              {servicesLabel[lang]}
            </a>
            <a href={commercialPath(lang)} className="inline-flex min-h-11 items-center rounded-full border border-line bg-cream px-4 text-sm font-semibold">
              {ui.commercial}
            </a>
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
  if (lang === "en") return `Hello! Writing from the NOVA site about: ${lower(topic)}.`;
  if (lang === "sr") return `Zdravo! Pišem sa sajta NOVA: ${lower(topic)}.`;
  return `Здравствуйте! Пишу с сайта NOVA: ${lower(topic)}.`;
}

// Only the first letter: city names keep their capitals.
function lower(text: string) {
  return text.charAt(0).toLowerCase() + text.slice(1);
}
