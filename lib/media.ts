import {
  R2_ALLOWED_TYPES,
  R2_MAX_BYTES,
  buildObjectKey,
  deleteObjectByUrl,
  isR2Configured,
  uploadObject,
} from "@/lib/r2";

function extensionFromMime(mime: string) {
  switch (mime) {
    case "image/jpeg":
    case "image/jpg":
      return "jpg";
    case "image/png":
      return "png";
    case "image/webp":
      return "webp";
    case "image/gif":
      return "gif";
    case "application/pdf":
      return "pdf";
    default:
      return "bin";
  }
}

function parseDataUrl(dataUrl: string): { mime: string; buffer: Buffer } | null {
  const match = /^data:([^;]+);base64,(.+)$/i.exec(dataUrl);
  if (!match) return null;
  const mime = match[1].toLowerCase();
  const buffer = Buffer.from(match[2], "base64");
  return { mime, buffer };
}

export async function uploadBufferToR2(params: {
  buffer: Buffer;
  contentType: string;
  folder?: string;
  filename?: string;
}) {
  const contentType = params.contentType.toLowerCase();
  if (!R2_ALLOWED_TYPES.has(contentType)) {
    throw new Error(`Unsupported file type: ${contentType}`);
  }
  if (params.buffer.byteLength > R2_MAX_BYTES) {
    throw new Error(`File too large. Max ${Math.round(R2_MAX_BYTES / (1024 * 1024))}MB`);
  }

  const filename =
    params.filename || `upload.${extensionFromMime(contentType)}`;
  const key = buildObjectKey(params.folder || "uploads", filename);
  return uploadObject({
    key,
    body: params.buffer,
    contentType,
  });
}

/**
 * Normalize media input before saving to DB.
 * - remote/local http(s) or /public paths are kept
 * - data URLs are uploaded to R2 (when configured) and replaced with public URLs
 */
export async function persistMediaInput(
  value: string | null | undefined,
  folder = "uploads"
): Promise<string | null> {
  if (!value) return null;
  const input = String(value).trim();
  if (!input) return null;

  if (input.startsWith("http://") || input.startsWith("https://") || input.startsWith("/")) {
    return input;
  }

  if (input.startsWith("data:")) {
    if (!isR2Configured()) {
      // Keep legacy base64 when R2 env is missing (local fallback).
      return input;
    }
    const parsed = parseDataUrl(input);
    if (!parsed) throw new Error("Invalid data URL");
    return uploadBufferToR2({
      buffer: parsed.buffer,
      contentType: parsed.mime,
      folder,
    });
  }

  return input;
}

export async function persistMediaList(
  values: Array<string | null | undefined>,
  folder = "uploads"
) {
  return Promise.all(values.map((value) => persistMediaInput(value, folder)));
}

export { deleteObjectByUrl, isR2Configured };
