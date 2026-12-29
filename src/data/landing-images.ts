export const heroSizes = "(min-width: 1152px) 536px, (min-width: 1024px) 46vw, calc(100vw - 40px)";

/** `/photos/x.webp` ships with `x-640.webp`, `x-768.webp` and `x-960.webp` downscales. 768w fits DPR-2 phones (~335–390 px slots) without falling through to 960w. */
export function srcSet(src: string) {
  const base = src.replace(/\.webp$/, "");
  return `${base}-640.webp 640w, ${base}-768.webp 768w, ${base}-960.webp 960w, ${src} 1280w`;
}
