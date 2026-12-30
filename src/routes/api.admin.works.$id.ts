import { createFileRoute } from "@tanstack/react-router";
import { requireAdmin } from "@/lib/admin/auth.server";
import { sql } from "@/lib/admin/db.server";

export const Route = createFileRoute("/api/admin/works/$id")({
  server: {
    handlers: {
      GET: async ({ params }) => {
        await requireAdmin();
        const [work] = await sql`select * from work_items where id = ${params.id}`;
        return Response.json(work || {});
      },
      POST: async ({ params, request }) => {
        await requireAdmin();
        const body = await request.json();
        if (body.photos !== undefined) {
          await sql`update work_items set photos = ${body.photos}, updated_at = now() where id = ${params.id}`;
        }
        return Response.json({ ok: true });
      },
    },
  },
});
