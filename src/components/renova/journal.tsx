import type { CSSProperties, ReactNode } from "react";
import { ArrowUpRight, Calculator } from "lucide-react";
import {
  articlesPath,
  categories,
  categoryPath,
  getArticlePath,
  getCategory,
  homePath,
  journalCopy,
  type ArticleCardView,
  type ArticleView,
  type CategoryId,
} from "@/data/journal";
import { commercialMore, commercialPath } from "@/data/commercial-paths";
import { allServicesLabel, serviceIds, serviceNav, servicePath, servicesHubPath, servicesLabel, type ServiceId } from "@/data/service-paths";
import type { Lang } from "@/data/site";

const langs: Lang[] = ["ru", "en", "sr"];

export function JournalIndex({ lang, list }: { lang: Lang; list: ArticleCardView[] }) {
  const copy = journalCopy[lang];
  return (
    <Shell lang={lang} tail="">
      <h1 className="font-display text-[clamp(1.85rem,9vw,2.25rem)] font-extrabold break-words sm:text-5xl">{copy.title}</h1>
      <p className="mt-4 max-w-xl text-lg text-muted">{copy.lead}</p>
      <CategoryNav lang={lang} />
      <ul className="mt-10 grid gap-4 sm:grid-cols-2">
        {list.map((item) => (
          <li key={item.slug}>
            <ArticleCard lang={lang} article={item} />
          </li>
        ))}
      </ul>
    </Shell>
  );
}

export function JournalCategory({ lang, id, list }: { lang: Lang; id: string; list: ArticleCardView[] }) {
  const copy = journalCopy[lang];
  const category = getCategory(id);
  if (!category) return null;
  return (
    <Shell lang={lang} tail={`/category/${category.id}`}>
      <p className="text-sm font-semibold uppercase tracking-widest text-copper-text">{copy.title}</p>
      <h1 className="mt-3 font-display text-[clamp(1.85rem,9vw,2.25rem)] font-extrabold break-words">{category.title[lang]}</h1>
      <p className="mt-4 max-w-xl text-lg text-muted">{category.text[lang]}</p>
      <CategoryNav lang={lang} current={category.id} />
      {list.length === 0 ? <p className="mt-8 text-muted">{copy.empty}</p> : null}
      <ul className="mt-8 grid gap-4">
        {list.map((item) => (
          <li key={item.slug}>
            <ArticleCard lang={lang} article={item} />
          </li>
        ))}
      </ul>
    </Shell>
  );
}

// Longest run of letters that cannot wrap (spaces, hyphens, dashes and slashes are break points).
function longestWord(text: string) {
  return Math.max(0, ...text.split(/[\s\u00ad\-\u2013\u2014/]+/).map((word) => word.length));
}

// Phone sizes for the article h1. Syne is very wide, so a long Latin word at 36px can be wider
// than the phone column and gets split mid-word (no hyphenation dictionary for sr in most browsers).
// Titles with such words scale with the viewport below `sm`; from `sm` up nothing changes.
// Cyrillic falls back to the narrower system font, so the word threshold for ru is higher.
// Syne extrabold advance widths in em, measured in Chrome (unknown letters count as 1em, capitals +15%).
const syneEm: Record<string, number> = {
  a: 1.06, b: 1.1, c: 0.99, d: 1.1, e: 0.99, f: 0.62, g: 0.94, h: 1.01, i: 0.36, j: 0.36, k: 0.94, l: 0.36, m: 1.65,
  n: 1, o: 1.02, p: 1.06, q: 1.1, r: 0.56, s: 0.84, t: 0.63, u: 1, v: 0.92, w: 1.46, x: 0.98, y: 0.93, z: 0.9,
  č: 0.92, ć: 0.92, š: 0.92, ž: 0.82, đ: 1.01,
};

function wordEm(word: string) {
  let em = 0;
  for (const ch of word) {
    const lower = ch.toLowerCase();
    em += (syneEm[lower] ?? 1) * (ch === lower ? 1 : 1.15);
  }
  return em;
}

// Width in em of the widest Latin word when it is 13+ letters long or wider than 10.3em
// (e.g. "vodoinstalater", "waterproofing"), else 0. Such a word is wider than the phone column
// even at the reduced size, so the h1 is capped to fit it.
function longLatinWord(title: string, lang: Lang) {
  if (lang === "ru") return 0;
  const words = title.replace(/[^\p{L}\p{N}\s\u00ad\-\u2013\u2014/]/gu, "").split(/[\s\u00ad\-\u2013\u2014/]+/);
  let widest = 0;
  for (const word of words) if (word.length >= 13 || wordEm(word) >= 10.3) widest = Math.max(widest, wordEm(word));
  return widest;
}

function articleTitleSize(title: string, lang: Lang) {
  // Below sm: font-size <= (column width) / (word width in em); word width from syneEm (+3% margin).
  const fit = longLatinWord(title, lang) > 0;
  if (title.length > 60)
    return fit
      ? "text-[length:min(1.75rem,calc((100vw-2.5rem)/var(--h1-fit)))] sm:text-4xl lg:text-5xl"
      : "text-[clamp(1.5rem,8vw,1.75rem)] sm:text-4xl lg:text-5xl";
  if (fit) return "text-[length:min(2.25rem,calc((100vw-2.5rem)/var(--h1-fit)))] sm:text-5xl";
  if (longestWord(title) >= (lang === "ru" ? 12 : 8)) return "text-[clamp(1.75rem,8.6vw,2.25rem)] sm:text-5xl";
  return "text-4xl sm:text-5xl";
}

function articleTitleStyle(title: string, lang: Lang) {
  const em = longLatinWord(title, lang);
  return em ? ({ "--h1-fit": (em * 1.03).toFixed(2) } as CSSProperties) : undefined;
}

export function JournalArticle({ lang, article, related }: { lang: Lang; article: ArticleView; related: ArticleCardView[] }) {
  const copy = journalCopy[lang];
  const category = categories.find((item) => item.id === article.category)!;
  return (
    <Shell lang={lang} tail="" langHref={(code) => getArticlePath(article, code)}>
      <nav className="text-sm text-muted">
        <a href={homePath(lang)} className="hover:text-ink">
          {copy.home}
        </a>
        <span className="px-2">/</span>
        <a href={articlesPath(lang)} className="hover:text-ink">
          {copy.title}
        </a>
        <span className="px-2">/</span>
        <a href={categoryPath(lang, category.id)} className="hover:text-ink">
          {category.title[lang]}
        </a>
      </nav>
      <h1
        className={`mt-4 max-w-3xl font-display font-extrabold leading-tight break-words hyphens-auto ${articleTitleSize(
          article.title,
          lang,
        )}`}
        style={articleTitleStyle(article.title, lang)}
      >
        {article.title}
      </h1>
      <p className="mt-4 text-sm text-muted">
        {copy.updated} <time dateTime={article.updated}>{article.updated}</time> · NOVA
      </p>
      <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted">{article.lead}</p>
      <div className="mt-8 max-w-2xl">
        {article.body.map((block, index) => {
          if (block.type === "h2") {
            return (
              <h2 key={index} className="mt-8 font-display text-2xl font-bold">
                {block.text}
              </h2>
            );
          }
          if (block.type === "ul") {
            return (
              <ul key={index} className="mt-3 list-disc space-y-2 pl-5 text-muted">
                {block.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            );
          }
          return (
            <p key={index} className="mt-3 leading-relaxed text-muted">
              {block.text}
            </p>
          );
        })}
      </div>
      <ArticleCta lang={lang} slug={article.slug} category={article.category} />
      {article.faq?.length ? (
        <div className="mt-10 max-w-2xl divide-y divide-line border-y border-line">
          {article.faq.map((item) => (
            <details key={item.q} className="group py-4">
              <summary className="cursor-pointer list-none font-display text-lg font-bold">{item.q}</summary>
              <p className="pt-3 leading-relaxed text-muted">{item.a}</p>
            </details>
          ))}
        </div>
      ) : null}
      {related.length ? (
        <div className="mt-12">
          <h2 className="font-display text-2xl font-bold">{copy.more}</h2>
          <ul className="mt-4 grid gap-4 sm:grid-cols-2">
            {related.map((item) => (
              <li key={item.slug}>
                <ArticleCard lang={lang} article={item} heading="h3" />
              </li>
            ))}
          </ul>
        </div>
      ) : null}
    </Shell>
  );
}

// The service landing that matches the article: bathroom guides -> Belgrade bathroom page, Novi Sad guides -> Novi Sad page.
const tradeGuides: [ServiceId, readonly string[]][] = [
  ["tiling-belgrade", ["plitk", "zatirk"]],
  ["painting-belgrade", ["pokrask", "shpaklevk", "gletovan"]],
  ["electrical-belgrade", ["elektrik", "rozetk", "osveshchen"]],
  ["kitchen-belgrade", ["kuhn"]],
  ["cosmetic-belgrade", ["kosmetichesk"]],
  ["plumbing-belgrade", ["santehnik", "trub", "installyaciya", "protech", "smesitel", "polotencesushitel"]],
  ["drywall-belgrade", ["gipsokarton", "potol", "peregorodk", "shumoizolyaciya"]],
  ["plastering-screed-belgrade", ["shtukaturk", "styazhk",  "pol-"]],
  ["demolition-belgrade", ["demontazh", "snos-sten"]],
];

function serviceFor(slug: string, category: CategoryId): ServiceId | null {
  // Trade guides first: a tiling guide in the bath category should still point to the tiling page.
  for (const [id, parts] of tradeGuides) if (parts.some((part) => slug.includes(part))) return id;
  if (slug.includes("novi-sad") && category === "bath") return "bathroom-novi-sad";
  if (category === "bath") return "bathroom-belgrade";
  if (slug.includes("novi-sad")) return "apartment-novi-sad";
  return null;
}

function ArticleCta({ lang, slug, category }: { lang: Lang; slug: string; category: CategoryId }) {
  const copy = journalCopy[lang];
  const service = serviceFor(slug, category);
  return (
    <aside className="mt-10 max-w-2xl rounded-card border border-line bg-cream p-5 sm:p-6">
      <h2 className="font-display text-2xl font-bold break-words">{copy.ctaTitle}</h2>
      <p className="mt-2 leading-relaxed text-muted">{copy.ctaText}</p>
      <div className="mt-5 flex flex-wrap gap-3">
        <a href={`${homePath(lang)}#estimate`} className="inline-flex h-12 items-center gap-2 rounded-full bg-copper px-5 font-semibold text-cream">
          <Calculator className="size-4" aria-hidden="true" />
          {copy.ctaCalc}
        </a>
        <a href={`${homePath(lang)}#request`} className="inline-flex h-12 items-center rounded-full border border-ink px-5 font-semibold">
          {copy.ctaRequest}
        </a>
      </div>
      {service ? (
        <a href={servicePath(lang, service)} className="mt-3 inline-flex min-h-11 items-center gap-1 text-sm font-semibold text-copper-text">
          {serviceNav[service][lang]}
          <ArrowUpRight className="size-4" aria-hidden="true" />
        </a>
      ) : null}
    </aside>
  );
}

function ArticleCard({ lang, article, heading: Heading = "h2" }: { lang: Lang; article: ArticleCardView; heading?: "h2" | "h3" }) {
  const copy = journalCopy[lang];
  const category = categories.find((item) => item.id === article.category)!;
  return (
    <a href={getArticlePath(article, lang)} className="block h-full rounded-card border border-line bg-cream p-5">
      <p className="text-sm font-semibold text-copper-text">{category.title[lang]}</p>
      <Heading className="mt-2 font-display text-2xl font-bold leading-tight break-words">{article.title}</Heading>
      <p className="mt-3 text-sm leading-relaxed text-muted">{article.description}</p>
      <p className="mt-4 text-sm font-semibold">{copy.read}</p>
    </a>
  );
}

function CategoryNav({ lang, current }: { lang: Lang; current?: CategoryId }) {
  const copy = journalCopy[lang];
  const item = (href: string, label: string, on: boolean) => (
    <a
      href={href}
      className={`inline-flex h-10 shrink-0 items-center rounded-full px-4 text-sm font-semibold ${on ? "bg-ink text-cream" : "border border-line bg-cream"}`}
      aria-current={on ? "page" : undefined}
    >
      {label}
    </a>
  );
  return (
    <div className="mt-6 flex gap-2 overflow-x-auto pb-1">
      {item(articlesPath(lang), copy.all, !current)}
      {categories.map((category) => item(categoryPath(lang, category.id), category.title[lang], current === category.id))}
    </div>
  );
}

// langHref: the same page in another language (articles have a different slug per language); default swaps the prefix.
function Shell({ lang, tail, langHref, children }: { lang: Lang; tail: string; langHref?: (code: Lang) => string; children: ReactNode }) {
  const copy = journalCopy[lang];
  return (
    <div className="min-h-screen bg-paper text-ink">
      <header className="border-b border-line/80">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-3 px-5">
          <a href={homePath(lang)} className="flex items-center gap-2">
            <span className="grid size-8 place-items-center rounded-full bg-ink font-display text-sm font-bold text-cream">N</span>
            <span className="font-display text-lg font-bold tracking-tight">NOVA</span>
          </a>
          <nav className="flex items-center gap-4 text-sm">
            <a href={articlesPath(lang)} className="font-semibold">
              {copy.nav}
            </a>
            <span className="flex gap-2 text-muted">
              {langs.map((code) => (
                <a
                  key={code}
                  href={langHref ? langHref(code) : `${articlesPath(code)}${tail}`}
                  className={code === lang ? "font-semibold text-ink" : ""}
                  aria-current={code === lang ? "page" : undefined}
                  hrefLang={code}
                >
                  {code.toUpperCase()}
                </a>
              ))}
            </span>
          </nav>
        </div>
      </header>
      <main className="mx-auto max-w-6xl px-5 py-12">{children}</main>
      <footer className="border-t border-line">
        <nav aria-label={servicesLabel[lang]} className="mx-auto max-w-6xl px-5 py-8">
          <p className="text-xs font-semibold uppercase tracking-widest text-muted">{servicesLabel[lang]}</p>
          <ul className="mt-1 flex flex-wrap gap-x-4 text-sm font-semibold text-copper-text">
            {serviceIds.map((id) => (
              <li key={id}>
                <a href={servicePath(lang, id)} className="inline-block py-1">
                  {serviceNav[id][lang]}
                </a>
              </li>
            ))}
            <li>
              <a href={servicesHubPath(lang)} className="inline-block py-1 underline underline-offset-2">
                {allServicesLabel[lang]}
              </a>
            </li>
            <li>
              <a href={commercialPath(lang)} className="inline-block py-1">
                {commercialMore[lang]}
              </a>
            </li>
          </ul>
        </nav>
      </footer>
    </div>
  );
}
