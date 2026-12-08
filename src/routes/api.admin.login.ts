import { createFileRoute } from "@tanstack/react-router";
import { verifyAdminPassword, checkRateLimit, recordAttempt, createSession } from "@/lib/admin/auth.server";

export const Route = createFileRoute("/api/admin/login")({
  server: {
    handlers: {
      POST: async ({ request }) => {
        const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "unknown";
        const ua = request.headers.get("user-agent") ?? "";
        if (!(await checkRateLimit(ip))) {
          return new Response("too many attempts", { status: 429 });
        }
        const form = await request.formData();
        const password = String(form.get("password") ?? "");
        const ok = await verifyAdminPassword(password);
        await recordAttempt(ip, ok);
        if (!ok) return new Response("invalid", { status: 401 });
        await createSession(ip, ua);
        return new Response(null, { status: 302, headers: { Location: "/admin/projects" } });
      },
    },
  },
});
