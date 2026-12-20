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
        const token = await createSession(ip, ua);
        const maxAge = 7 * 86400;
        const cookie = `nova_admin_session=${token}; HttpOnly; Secure; SameSite=Strict; Path=/; Max-Age=${maxAge}`;
        return new Response(null, {
          status: 302,
          headers: { Location: "/admin/projects", "Set-Cookie": cookie },
        });
      },
    },
  },
});
