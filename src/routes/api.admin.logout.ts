import { createFileRoute } from "@tanstack/react-router";
import { destroySession } from "@/lib/admin/auth.server";

export const Route = createFileRoute("/api/admin/logout")({
  server: {
    handlers: {
      POST: async () => {
        await destroySession();
        return new Response(null, { status: 302, headers: { Location: "/admin" } });
      },
    },
  },
});
