import type { Article } from "@/data/journal";

// Common words that say little about an article's specific topic.
const stop = new Set(
  ("ремонт ремонта ремонте ремонту квартира квартиры квартире квартиру квартирой " +
    "белграде белград белграда нови саде сербии сербия как что это для при или если можно нужно надо " +
    "после перед который которые которых также только чтобы более будет будут есть нет его она они вам вас " +
    "ваш ваша даже где когда сколько стоит цена цены работы работ работу работа евро еще всё все всего " +
    "один одна уже чем так эти этот эта того через между собой").split(" "),
);

const suffixes = [
  "иями", "ями", "ами", "ого", "его", "ому", "ему", "ыми", "ими", "ией", "иях", "иям",
  "ые", "ие", "ая", "яя", "ое", "ее", "ый", "ий", "ой", "ых", "их", "ым", "им", "ую", "юю",
  "ом", "ем", "ам", "ям", "ах", "ях", "ов", "ев", "ей", "ию", "ия", "ии",
  "ы", "и", "а", "я", "у", "ю", "е", "о", "ь",
];

function tokens(text: string): string[] {
  const result: string[] = [];
  for (let word of text.toLowerCase().replaceAll("ё", "е").match(/[а-я]+/g) ?? []) {
    if (word.length < 3 || stop.has(word)) continue;
    for (const suffix of suffixes) {
      if (word.endsWith(suffix) && word.length - suffix.length >= 4) {
        word = word.slice(0, -suffix.length);
        break;
      }
    }
    result.push(word);
  }
  return result;
}

type Vector = Map<string, number>;
const cache = new WeakMap<Article[], Map<string, Vector>>();

// Use the original Russian text so every language version links to the same related articles.
function vectors(all: Article[]) {
  const cached = cache.get(all);
  if (cached) return cached;
  const result = new Map<string, Vector>();
  const frequency = new Map<string, number>();
  for (const article of all) {
    const vector: Vector = new Map();
    for (const word of new Set(tokens(article.title.ru))) vector.set(word, 5);
    for (const word of new Set(tokens(article.description.ru))) vector.set(word, (vector.get(word) ?? 0) + 2);
    const body = new Map<string, number>();
    for (const block of article.body.ru) {
      const texts = block.type === "ul" ? block.items : [block.text];
      for (const text of texts) for (const word of tokens(text)) body.set(word, (body.get(word) ?? 0) + 1);
    }
    for (const [word, count] of body) vector.set(word, (vector.get(word) ?? 0) + Math.min(count, 4) * 0.5);
    for (const word of vector.keys()) frequency.set(word, (frequency.get(word) ?? 0) + 1);
    result.set(article.slug, vector);
  }
  for (const vector of result.values()) {
    let squares = 0;
    for (const [word, weight] of vector) {
      const value = weight * Math.log((all.length + 1) / ((frequency.get(word) ?? 0) + 1));
      vector.set(word, value);
      squares += value * value;
    }
    const norm = Math.sqrt(squares) || 1;
    for (const [word, value] of vector) vector.set(word, value / norm);
  }
  cache.set(all, result);
  return result;
}

/** Score by shared article content, with a small preference for the same category. */
export function contentScores(current: Article, all: Article[]): Map<string, number> {
  const index = vectors(all);
  const own = index.get(current.slug) ?? new Map<string, number>();
  const scores = new Map<string, number>();
  for (const item of all) {
    if (item.slug === current.slug) continue;
    const other = index.get(item.slug);
    let score = item.category === current.category ? 0.04 : 0;
    if (other) for (const [word, value] of own) score += value * (other.get(word) ?? 0);
    scores.set(item.slug, score);
  }
  return scores;
}
