// Client-safe journal helpers: types, categories, copy, paths and <head> builders.
// The article texts live in articles.ts and are only read on the server
// (see src/lib/journal-data.ts), so they stay out of the browser bundle.
import type { Lang } from "@/data/site";

export type Block =
  | { type: "p"; text: string }
  | { type: "h2"; text: string }
  | { type: "ul"; items: string[] };

export type CategoryId = "prices" | "bath" | "engineering" | "handover" | "prep";

type L = Record<Lang, string>;

export const categories: { id: CategoryId; title: L; text: L }[] = [
  {
    id: "prices",
    title: { ru: "Цены", en: "Prices", sr: "Cene" },
    text: {
      ru: "Ставки за м² в Белграде и Нови-Саде: только работа, без материалов.",
      en: "Rates per m² in Belgrade and Novi Sad: labour only, materials apart.",
      sr: "Cene po m² u Beogradu i Novom Sadu: samo rad, materijal odvojeno.",
    },
  },
  {
    id: "bath",
    title: { ru: "Санузел", en: "Bathrooms", sr: "Kupatilo" },
    text: {
      ru: "Мокрые зоны: гидроизоляция, скрытая разводка и плитка.",
      en: "Wet rooms: tanking, concealed pipes and tile.",
      sr: "Mokre zone: hidroizolacija, skrivena instalacija i pločice.",
    },
  },
  {
    id: "engineering",
    title: { ru: "Инженерия", en: "Services", sr: "Instalacije" },
    text: {
      ru: "Электрика и сантехника: что входит в работу мастера.",
      en: "Electrics and plumbing: what the labour rate covers.",
      sr: "Elektrika i vodovod: šta ulazi u cenu rada.",
    },
  },
  {
    id: "handover",
    title: { ru: "Приёмка", en: "Handover", sr: "Prijem" },
    text: {
      ru: "Как закрывать этап и когда платить вторые 50%.",
      en: "How to close a stage and when the second 50% is due.",
      sr: "Kako se zatvara faza i kada se plaća drugih 50%.",
    },
  },
  {
    id: "prep",
    title: { ru: "Подготовка", en: "Preparation", sr: "Priprema" },
    text: {
      ru: "Новостройка под чистовую и порядок работ до покраски.",
      en: "A new flat before the finishes, and the order of work.",
      sr: "Novogradnja pre završnice i redosled radova.",
    },
  },
];

/**
 * Article photo: `src` is the base path without extension (e.g. "/photos/art-shower-modern");
 * the files are `<src>.webp` (1280×720) plus `<src>-960.webp`, `-768` and `-640` (16:9).
 * Build them with articlePhoto("<key>") from article-photos.ts. Alt describes the frame only.
 */
export type ArticlePhoto = {
  src: string;
  alt: Record<Lang, string>;
};

/** An article photo in one language. */
export type ArticlePhotoView = { src: string; alt: string };

/** Responsive srcset for an article photo base path. */
export function photoSrcSet(src: string, widths: readonly (640 | 768 | 960 | 1280)[] = [640, 768, 960, 1280]) {
  return widths.map((width) => `${src}${width === 1280 ? "" : `-${width}`}.webp ${width}w`).join(", ");
}

/** Localized URL slugs: RU lives in "slug", EN and SR here. Lowercase ASCII [a-z0-9-], unique per language. */
export type ArticleSlugs = { en: string; sr: string };

export type Article = {
  /** RU URL slug and the article's permanent key (related articles, service links, CTA matching). */
  slug: string;
  /** EN and SR URL slugs, e.g. { en: "bathroom-renovation-timeline", sr: "rok-renoviranja-kupatila" }. */
  slugs: ArticleSlugs;
  category: CategoryId;
  updated: string;
  /** Cover: article hero, card thumbnail, og:image and JSON-LD image. */
  cover: ArticlePhoto;
  /** Photo in the middle of the body; must differ from the cover. */
  inlinePhoto?: ArticlePhoto;
  title: L;
  /** Optional <title>/og:title override per language (the visible h1 keeps `title`). " | NOVA" is appended. */
  seoTitle?: Partial<L>;
  description: L;
  lead: L;
  body: Record<Lang, Block[]>;
  faq?: { q: L; a: L }[];
};

/** One article in one language — what the client gets for an article page. */
export type ArticleView = {
  cover: ArticlePhotoView;
  inlinePhoto?: ArticlePhotoView;
  slug: string;
  slugs: ArticleSlugs;
  category: CategoryId;
  updated: string;
  title: string;
  seoTitle?: string;
  description: string;
  lead: string;
  body: Block[];
  faq?: { q: string; a: string }[];
};

/** One article in one language — what the client gets for lists and cards. */
export type ArticleCardView = Pick<ArticleView, "cover" | "slug" | "category" | "title" | "description"> & {
  /** Only the slug for the language in which this card is rendered. */
  slugs: Partial<ArticleSlugs>;
};

type ArticleLink = { slug: string; slugs: ArticleSlugs } | ArticleCardView;

type ArticleHeadData = Pick<ArticleView, "cover" | "slug" | "slugs" | "category" | "updated" | "title" | "seoTitle" | "description" | "faq">;

export const journalCopy = {
  ru: {
    nav: "Статьи",
    title: "Разбор ремонта",
    lead: "Цены, санузел, электрика и приёмка по Белграду и Нови-Саду. Конкретно, без общих советов.",
    seoTitle: "Статьи о ремонте квартир в Белграде и Нови-Саде",
    seoDescription: "Статьи NOVA о ремонте квартир в Белграде и Нови-Саде: цены и смета, санузел и плитка, электрика и сантехника, приёмка работ. Конкретно, без общих советов.",
    all: "Все темы",
    read: "Читать",
    updated: "Обновлено",
    home: "На главную",
    more: "Читайте также",
    ctaTitle: "Посчитаем ваш ремонт",
    ctaText: "Прикиньте бюджет в калькуляторе по нашим ставкам за м² или оставьте заявку: приедем на бесплатный замер в Белграде или Нови-Саде и зафиксируем смету.",
    ctaCalc: "Рассчитать стоимость",
    ctaRequest: "Заказать замер",
    empty: "В этой теме пока нет статей.",
  },
  en: {
    nav: "Guides",
    title: "Renovation notes",
    lead: "Prices, bathrooms, electrics and handover in Belgrade and Novi Sad. Specific, not generic advice.",
    seoTitle: "Apartment renovation guides: Belgrade and Novi Sad",
    seoDescription: "NOVA guides to apartment renovation in Belgrade and Novi Sad: prices, bathrooms and tiling, electrics and plumbing, handover. Specific, not generic advice.",
    all: "All topics",
    read: "Read",
    updated: "Updated",
    home: "Home",
    more: "Related guides",
    ctaTitle: "Let's price your renovation",
    ctaText: "Get a budget in the calculator with our per-m² rates, or send a request: we come for a free site visit in Belgrade or Novi Sad and fix the quote.",
    ctaCalc: "Estimate the cost",
    ctaRequest: "Book a site visit",
    empty: "No articles in this topic yet.",
  },
  sr: {
    nav: "Tekstovi",
    title: "Beleške o renoviranju",
    lead: "Cene, kupatilo, elektrika i prijem u Beogradu i Novom Sadu. Konkretno, bez opštih saveta.",
    seoTitle: "Beleške o renoviranju stanova u Beogradu i Novom Sadu",
    seoDescription: "Tekstovi NOVA o renoviranju stanova u Beogradu i Novom Sadu: cene, kupatilo i pločice, elektrika i vodovod, prijem radova. Konkretno, bez opštih saveta.",
    all: "Sve teme",
    read: "Čitaj",
    updated: "Ažurirano",
    home: "Početna",
    more: "Pročitajte i",
    ctaTitle: "Izračunajmo vaše renoviranje",
    ctaText: "Procenite budžet u kalkulatoru po našim cenama po m² ili pošaljite zahtev: dolazimo na besplatno merenje u Beogradu ili Novom Sadu i utvrđujemo predračun.",
    ctaCalc: "Izračunaj cenu",
    ctaRequest: "Zakaži merenje",
    empty: "U ovoj temi još nema tekstova.",
  },
} as const;

export function homePath(lang: Lang) {
  return lang === "ru" ? "/" : `/${lang}`;
}

export function articlesPath(lang: Lang) {
  return lang === "ru" ? "/articles" : `/${lang}/articles`;
}

export function articlePath(lang: Lang, slug: string) {
  return `${articlesPath(lang)}/${slug}`;
}

/** URL slug of an article in one language (RU = the canonical slug). */
export function getArticleSlug(article: ArticleLink, lang: Lang): string {
  if (lang === "ru") return article.slug;
  const slugs: Partial<ArticleSlugs> = article.slugs;
  const slug = slugs[lang];
  // Full articles carry every language; cards carry the language they are rendered in.
  return slug === undefined ? article.slug : slug;
}

/** Localized path of an article, e.g. /en/articles/bathroom-renovation-timeline. */
export function getArticlePath(article: ArticleLink, lang: Lang) {
  return articlePath(lang, getArticleSlug(article, lang));
}

export function categoryPath(lang: Lang, id: CategoryId) {
  return `${articlesPath(lang)}/category/${id}`;
}

export function getCategory(id: string) {
  return categories.find((item) => item.id === id);
}

export function articleHead(lang: Lang, origin: string, article: ArticleHeadData | undefined) {
  if (!article) return { meta: [] };
  // Search title can differ from the h1 when a page targets a specific query.
  return pageHead(lang, origin, getArticlePath(article, lang), article.seoTitle ?? article.title, article.description, articleJson(lang, origin, article), "article", (code) => getArticlePath(article, code), article.cover);
}

export function categoryHead(lang: Lang, origin: string, id: string, seo?: { title: string; description: string } | null) {
  const category = getCategory(id);
  if (!category) return { meta: [] };
  // seo (search title/description) comes from the server loader; fall back to the short section name.
  const title = seo?.title ?? `${category.title[lang]} — ${journalCopy[lang].title}`;
  const description = seo?.description ?? category.text[lang];
  return pageHead(lang, origin, categoryPath(lang, category.id), title, description, breadcrumbJson(lang, origin, [
    [journalCopy[lang].title, articlesPath(lang)],
    [category.title[lang], categoryPath(lang, category.id)],
  ]));
}

export function articlesIndexHead(lang: Lang, origin: string) {
  // <title>/description carry the search phrase; the visible h1 and breadcrumb keep the short section name.
  return pageHead(lang, origin, articlesPath(lang), journalCopy[lang].seoTitle, journalCopy[lang].seoDescription, breadcrumbJson(lang, origin, [
    [journalCopy[lang].title, articlesPath(lang)],
  ]));
}

function pageHead(
  lang: Lang,
  origin: string,
  path: string,
  title: string,
  description: string,
  json: unknown,
  ogType: "article" | "website" = "website",
  // Path of the same page in each language (articles have their own slug per language); default swaps the /en, /sr prefix.
  localized: (code: Lang) => string = (code) => pathFor(code, path, lang),
  // Article pages share their cover (1280×720 WebP); other pages keep the branded og-nova.jpg (1200×630).
  photo?: ArticlePhotoView,
) {
  const url = origin ? `${origin}${path}` : path;
  const imagePath = photo ? `${photo.src}.webp` : "/og-nova.jpg";
  const image = origin ? `${origin}${imagePath}` : imagePath;
  const fullTitle = `${title} | NOVA`;
  const locale = lang === "ru" ? "ru_RU" : lang === "sr" ? "sr_RS" : "en_GB";
  const alternates = (["ru", "en", "sr"] as const).map((code) => ({
    rel: "alternate" as const,
    hrefLang: code,
    href: origin ? `${origin}${localized(code)}` : localized(code),
  }));
  return {
    meta: [
      { title: fullTitle },
      { name: "description", content: description },
      {
        name: "keywords",
        content:
          lang === "en"
            ? "NOVA, apartment renovation Belgrade, Novi Sad, bathroom, tile, plaster"
            : lang === "sr"
              ? "NOVA, renoviranje stanova Beograd, Novi Sad, kupatilo, pločice"
              : "NOVA, ремонт квартир Белград, Нови-Сад, санузел, плитка, смета",
      },
      { name: "robots", content: "index, follow, max-image-preview:large, max-snippet:-1" },
      { name: "author", content: "NOVA" },
      { property: "og:type", content: ogType },
      { property: "og:title", content: fullTitle },
      { property: "og:description", content: description },
      { property: "og:url", content: url },
      { property: "og:image", content: image },
      { property: "og:image:width", content: photo ? "1280" : "1200" },
      { property: "og:image:height", content: photo ? "720" : "630" },
      ...(photo ? [{ property: "og:image:type", content: "image/webp" }, { property: "og:image:alt", content: photo.alt }] : []),
      { property: "og:locale", content: locale },
      { property: "og:site_name", content: "NOVA" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: fullTitle },
      { name: "twitter:description", content: description },
      { name: "twitter:image", content: image },
    ],
    links: [
      { rel: "canonical", href: url },
      ...alternates,
      { rel: "alternate", hrefLang: "x-default", href: origin ? `${origin}${localized("ru")}` : localized("ru") },
    ],
    scripts: [{ type: "application/ld+json", children: JSON.stringify(json) }],
  };
}

function pathFor(target: Lang, path: string, from: Lang) {
  const stripped = path.replace(articlesPath(from), "") || "";
  return `${articlesPath(target)}${stripped}`;
}

function articleJson(lang: Lang, origin: string, article: ArticleHeadData) {
  const path = getArticlePath(article, lang);
  const url = origin ? `${origin}${path}` : path;
  const graph: object[] = [
    {
      "@type": "Article",
      headline: article.title,
      description: article.description,
      datePublished: article.updated,
      dateModified: article.updated,
      inLanguage: lang,
      mainEntityOfPage: url,
      author: { "@type": "Organization", name: "NOVA", url: origin ? `${origin}${homePath(lang)}` : homePath(lang) },
      // Google's Article rich result reads publisher.logo (min 112 px); icon-512 is the square brand mark.
      publisher: {
        "@type": "Organization",
        name: "NOVA",
        url: origin ? `${origin}${homePath(lang)}` : homePath(lang),
        logo: { "@type": "ImageObject", url: origin ? `${origin}/icons/icon-512.png` : "/icons/icon-512.png", width: 512, height: 512 },
      },
      image: {
        "@type": "ImageObject",
        url: origin ? `${origin}${article.cover.src}.webp` : `${article.cover.src}.webp`,
        width: 1280,
        height: 720,
      },
    },
    ...(breadcrumbJson(lang, origin, [
      [journalCopy[lang].title, articlesPath(lang)],
      [categories.find((item) => item.id === article.category)!.title[lang], categoryPath(lang, article.category)],
      [article.title, path],
    ])["@graph"] as object[]),
  ];
  if (article.faq?.length) {
    graph.push({
      "@type": "FAQPage",
      mainEntity: article.faq.map((item) => ({
        "@type": "Question",
        name: item.q,
        acceptedAnswer: { "@type": "Answer", text: item.a },
      })),
    });
  }
  return { "@context": "https://schema.org", "@graph": graph };
}

function breadcrumbJson(lang: Lang, origin: string, crumbs: [string, string][]) {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: journalCopy[lang].home, item: origin ? `${origin}${homePath(lang)}` : homePath(lang) },
          ...crumbs.map(([name, path], index) => ({
            "@type": "ListItem",
            position: index + 2,
            name,
            item: origin ? `${origin}${path}` : path,
          })),
        ],
      },
    ],
  };
}

