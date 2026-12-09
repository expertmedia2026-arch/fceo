import { NextRequest, NextResponse } from "next/server";
import {
  R2_ALLOWED_TYPES,
  R2_MAX_BYTES,
  buildObjectKey,
  isR2Configured,
  keyFromPublicUrl,
  uploadObject,
} from "@/lib/r2";

export const runtime = "nodejs";

export async function POST(req: NextRequest) {
  try {
    if (!isR2Configured()) {
      return NextResponse.json(
        {
          error:
            "Cloudflare R2 is not configured. Add R2_ACCOUNT_ID, R2_ACCESS_KEY_ID, R2_SECRET_ACCESS_KEY, R2_BUCKET_NAME, and R2_PUBLIC_URL.",
        },
        { status: 503 }
      );
    }

    const form = await req.formData();
    const file = form.get("file");
    const folder = String(form.get("folder") || "uploads");

    if (!(file instanceof File)) {
      return NextResponse.json({ error: "file is required" }, { status: 400 });
    }

    const contentType = (file.type || "application/octet-stream").toLowerCase();
    if (!R2_ALLOWED_TYPES.has(contentType)) {
      return NextResponse.json(
        { error: "Unsupported file type. Use JPG, PNG, WEBP, GIF, or PDF." },
        { status: 400 }
      );
    }

    if (file.size > R2_MAX_BYTES) {
      return NextResponse.json(
        { error: `File too large. Max ${Math.round(R2_MAX_BYTES / (1024 * 1024))}MB.` },
        { status: 400 }
      );
    }

    const bytes = Buffer.from(await file.arrayBuffer());
    const key = buildObjectKey(folder, file.name || "upload");
    const url = await uploadObject({
      key,
      body: bytes,
      contentType,
    });

    return NextResponse.json(
      {
        url,
        key,
        contentType,
        size: file.size,
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("R2 upload failed:", error);
    const message = error instanceof Error ? error.message : "Upload failed";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}

export async function DELETE(req: NextRequest) {
  try {
    if (!isR2Configured()) {
      return NextResponse.json({ error: "R2 is not configured" }, { status: 503 });
    }

    const { searchParams } = new URL(req.url);
    const url = searchParams.get("url");
    if (!url) {
      return NextResponse.json({ error: "url required" }, { status: 400 });
    }

    const key = keyFromPublicUrl(url);
    if (!key) {
      return NextResponse.json({ error: "URL is not an R2 object" }, { status: 400 });
    }

    const { deleteObjectByKey } = await import("@/lib/r2");
    await deleteObjectByKey(key);
    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error("R2 delete failed:", error);
    const message = error instanceof Error ? error.message : "Delete failed";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
