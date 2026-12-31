import { createRootRoute, HeadContent, Outlet, Scripts, useRouterState } from "@tanstack/react-router";
import { AuthProvider } from "@/lib/auth/provider";
import { PreviewHostBridge } from "@/components/preview-host-bridge";
import { langFromPath } from "@/data/lang";
import appCss from "../styles.css?url";
import manropeLatin from "../assets/fonts/manrope-latin.woff2?url";
import manropeCyrillic from "../assets/fonts/manrope-cyrillic.woff2?url";
import manropeLatinExt from "../assets/fonts/manrope-latin-ext.woff2?url";
import syneLatin from "../assets/fonts/syne-latin.woff2?url";
import syneLatinExt from "../assets/fonts/syne-latin-ext.woff2?url";
import type { Lang } from "@/data/site";

/**
 * Preload only the font subsets a language actually renders: Cyrillic for ru,
 * Latin Extended (č ć š ž đ) for sr. The rest still load on demand via unicode-range.
 */
const fontsByLang: Record<Lang, string[]> = {
  ru: [manropeLatin, manropeCyrillic, syneLatin],
  en: [manropeLatin, syneLatin],
  sr: [manropeLatin, manropeLatinExt, syneLatin, syneLatinExt],
};

const fontPreloads = (lang: Lang) =>
  fontsByLang[lang].map((href) => ({
    rel: "preload",
    href,
    as: "font",
    type: "font/woff2",
    crossOrigin: "anonymous" as const,
  }));

export const Route = createRootRoute({
  head: ({ matches }) => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { name: "theme-color", content: "#1a1612" },
      { name: "apple-mobile-web-app-capable", content: "yes" },
      { name: "mobile-web-app-capable", content: "yes" },
      { name: "apple-mobile-web-app-title", content: "NOVA" },
      { name: "apple-mobile-web-app-status-bar-style", content: "black" },
      { name: "yandex-verification", content: "cfb87b533232222f" },
    ],
    links: [
      { rel: "icon", href: "/favicon.ico", sizes: "32x32" },
      { rel: "icon", type: "image/png", sizes: "48x48", href: "/icons/icon-48.png" },
      { rel: "icon", type: "image/png", sizes: "96x96", href: "/icons/icon-96.png" },
      { rel: "icon", type: "image/png", sizes: "192x192", href: "/icons/icon-192.png" },
      { rel: "icon", type: "image/svg+xml", href: "/favicon.svg" },
      { rel: "apple-touch-icon", sizes: "180x180", href: "/icons/icon-180.png" },
      { rel: "manifest", href: "/manifest.webmanifest" },
      ...fontPreloads(langFromPath(matches[matches.length - 1]?.pathname ?? "/")),
      { rel: "stylesheet", href: appCss },
    ],
  }),
  component: Root,
});

function Root() {
  const pathname = useRouterState({ select: (state) => state.location.pathname });
  const lang = langFromPath(pathname);
  return (
    <html lang={lang} className="antialiased" suppressHydrationWarning>
      <head>
        <HeadContent />
      </head>
      <body>
        <PreviewHostBridge />
        <AuthProvider>
          <Outlet />
        </AuthProvider>
        <Scripts />
      </body>
    </html>
  );
}
