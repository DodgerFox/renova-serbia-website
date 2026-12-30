import { createFileRoute } from "@tanstack/react-router";
import { requireAdmin } from "@/lib/admin/auth.server";
import { getSql } from "@/lib/db";

export const Route = createFileRoute("/api/admin/events")({
  server: {
    handlers: {
      POST: async ({ request }) => {
        await requireAdmin();
        const sql = await getSql();
        const body = await request.json();
        const id = body.id || crypto.randomUUID();
        await sql`insert into events (id, project_id, title, type, date, note)
          values (${id}, ${body.project_id ?? null}, ${body.title}, ${body.type ?? "custom"}, ${body.date}, ${body.note ?? null})
          on conflict (id) do update set title = excluded.title, date = excluded.date, note = excluded.note`;
        return Response.json({ id });
      },
      DELETE: async ({ request }) => {
        await requireAdmin();
        const sql = await getSql();
        const { id } = await request.json();
        await sql`delete from events where id = ${id}`;
        return Response.json({ ok: true });
      },
    },
  },
});
