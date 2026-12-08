import { createFileRoute } from "@tanstack/react-router";
import { requireAdmin } from "@/lib/admin/auth.server";
import { upsertProject } from "@/lib/admin/projects.server";

export const Route = createFileRoute("/api/admin/projects")({
  server: {
    handlers: {
      POST: async ({ request }) => {
        await requireAdmin();
        const body = await request.json();
        const id = await upsertProject(body);
        return Response.json({ id });
      },
    },
  },
});
