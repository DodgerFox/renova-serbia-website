import { createFileRoute } from "@tanstack/react-router";
import { requireAdmin } from "@/lib/admin/auth.server";
import { deletePayment } from "@/lib/admin/services.server";

export const Route = createFileRoute("/api/admin/payments")({
  server: {
    handlers: {
      DELETE: async ({ request }) => {
        await requireAdmin();
        const { id } = await request.json();
        await deletePayment(id);
        return Response.json({ ok: true });
      },
    },
  },
});
