/**
 * Mount once in `__root.tsx` so the Grok preview chrome can drive navigation
 * (and later receive registered routes). Noops when the app is not embedded.
 *
 * The bridge module (and the zod schemas it validates messages with) is only
 * downloaded when the page is actually framed by a Grok embedder, so the
 * public site does not ship it in the shared bundle.
 */

import { useEffect } from "react";
import { useRouter } from "@tanstack/react-router";
import { resolveParentEmbedderOrigin } from "@/lib/preview-embedder-origin";

function isFramedByEmbedder(): boolean {
  if (typeof window === "undefined") return false;
  const ancestorOrigin =
    typeof location.ancestorOrigins !== "undefined" && location.ancestorOrigins.length > 0
      ? location.ancestorOrigins[0]
      : null;
  return (
    resolveParentEmbedderOrigin(
      window.parent === window,
      document.referrer,
      ancestorOrigin,
      window.location.hostname,
    ) !== null
  );
}

export function PreviewHostBridge() {
  const router = useRouter();

  useEffect(() => {
    if (!isFramedByEmbedder()) return;
    let dispose: (() => void) | undefined;
    let cancelled = false;
    void import("@/lib/preview-host-bridge").then(
      ({ collectRoutePathsFromTree, installPreviewHostBridge }) => {
        if (cancelled) return;
        dispose = installPreviewHostBridge({
          navigate: (path) => {
            router.history.push(path);
          },
          getRoutePaths: () => collectRoutePathsFromTree(router.routeTree),
        });
      },
    );
    return () => {
      cancelled = true;
      dispose?.();
    };
  }, [router]);

  return null;
}
