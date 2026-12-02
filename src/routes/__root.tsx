import { createRootRoute, HeadContent, Outlet, Scripts, useRouterState } from "@tanstack/react-router";
import { AuthProvider } from "@/lib/auth/provider";
import { PreviewHostBridge } from "@/components/preview-host-bridge";
import { langFromPath } from "@/data/seo";
import appCss from "../styles.css?url";
import manropeLatin from "../assets/fonts/manrope-latin.woff2?url";
import manropeCyrillic from "../assets/fonts/manrope-cyrillic.woff2?url";
import syneLatin from "../assets/fonts/syne-latin.woff2?url";

const fontPreloads = [manropeLatin, manropeCyrillic, syneLatin].map((href) => ({
  rel: "preload",
  href,
  as: "font",
  type: "font/woff2",
  crossOrigin: "anonymous" as const,
}));

export const Route = createRootRoute({
  head: () => ({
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
      { rel: "icon", type: "image/svg+xml", href: "/favicon.svg" },
      { rel: "apple-touch-icon", sizes: "180x180", href: "/icons/icon-180.png" },
      { rel: "manifest", href: "/manifest.webmanifest" },
      ...fontPreloads,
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
