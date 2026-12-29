import { createFileRoute } from "@tanstack/react-router";
import { requireAdmin } from "@/lib/admin/auth.server";
import { S3Client, GetObjectCommand } from "@aws-sdk/client-s3";

const s3 = new S3Client({
  region: process.env.S3_REGION || "auto",
  endpoint: process.env.S3_ENDPOINT,
  credentials: {
    accessKeyId: process.env.S3_ACCESS_KEY || "",
    secretAccessKey: process.env.S3_SECRET_KEY || "",
  },
});

export const Route = createFileRoute("/api/admin/files/$key")({
  server: {
    handlers: {
      GET: async ({ params }) => {
        await requireAdmin();
        const bucket = process.env.S3_BUCKET || "nova";
        const res = await s3.send(new GetObjectCommand({ Bucket: bucket, Key: `uploads/${params.key}` }));
        const body = await res.Body?.transformToByteArray();
        if (!body) return new Response("Not found", { status: 404 });
        return new Response(body, {
          headers: { "Content-Type": res.ContentType || "image/jpeg", "Cache-Control": "private, max-age=3600" },
        });
      },
    },
  },
});
