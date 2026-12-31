import type { Lang } from "@/data/site";

export function langFromPath(pathname: string): Lang {
  if (pathname === "/en" || pathname.startsWith("/en/")) return "en";
  if (pathname === "/sr" || pathname.startsWith("/sr/")) return "sr";
  return "ru";
}

