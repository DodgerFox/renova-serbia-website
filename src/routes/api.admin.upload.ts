import { createFileRoute } from "@tanstack/react-router";
import { requireAdmin } from "@/lib/admin/auth.server";
import { writeFile, mkdir } from "node:fs/promises";
import { join } from "node:path";
import { randomUUID } from "node:crypto";

export const Route = createFileRoute("/api/admin/upload")({
  server: {
    handlers: {
      POST: async ({ request }) => {
        await requireAdmin();
        const form = await request.formData();
        const file = form.get("file") as File | null;
        if (!file) return Response.json({ error: "No file" }, { status: 400 });

        const ext = file.name.split(".").pop() || "jpg";
        const name = `${randomUUID()}.${ext}`;
        const dir = join(process.cwd(), "public", "uploads");
        await mkdir(dir, { recursive: true });
        await writeFile(join(dir, name), Buffer.from(await file.arrayBuffer()));

        return Response.json({ url: `/uploads/${name}` });
      },
    },
  },
});
