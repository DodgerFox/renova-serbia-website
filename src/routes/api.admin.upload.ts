import { createFileRoute } from "@tanstack/react-router";
import { requireAdmin } from "@/lib/admin/auth.server";
import { S3Client, PutObjectCommand } from "@aws-sdk/client-s3";
import { randomUUID } from "node:crypto";

const s3 = new S3Client({
  region: process.env.S3_REGION || "auto",
  endpoint: process.env.S3_ENDPOINT,
  credentials: {
    accessKeyId: process.env.S3_ACCESS_KEY || "",
    secretAccessKey: process.env.S3_SECRET_KEY || "",
  },
});

export const Route = createFileRoute("/api/admin/upload")({
  server: {
    handlers: {
      POST: async ({ request }) => {
        await requireAdmin();
        const form = await request.formData();
        const file = form.get("file") as File | null;
        if (!file) return Response.json({ error: "No file" }, { status: 400 });

        const ext = file.name.split(".").pop() || "jpg";
        const key = `uploads/${randomUUID()}.${ext}`;
        const bucket = process.env.S3_BUCKET || "nova";

        await s3.send(new PutObjectCommand({
          Bucket: bucket,
          Key: key,
          Body: Buffer.from(await file.arrayBuffer()),
          ContentType: file.type,
        }));

        const url = process.env.S3_PUBLIC_URL 
          ? `${process.env.S3_PUBLIC_URL}/${key}`
          : `${process.env.S3_ENDPOINT}/${bucket}/${key}`;

        return Response.json({ url });
      },
    },
  },
});
