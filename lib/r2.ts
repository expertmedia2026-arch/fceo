import {
  DeleteObjectCommand,
  PutObjectCommand,
  S3Client,
} from "@aws-sdk/client-s3";
import { randomUUID } from "crypto";

const ACCOUNT_ID = process.env.R2_ACCOUNT_ID || "";
const ACCESS_KEY_ID = process.env.R2_ACCESS_KEY_ID || "";
const SECRET_ACCESS_KEY = process.env.R2_SECRET_ACCESS_KEY || "";
const BUCKET = process.env.R2_BUCKET_NAME || "";
const PUBLIC_URL = (process.env.R2_PUBLIC_URL || process.env.NEXT_PUBLIC_R2_PUBLIC_URL || "").replace(
  /\/$/,
  ""
);
const JURISDICTION = (process.env.R2_JURISDICTION || "").toLowerCase(); // "" | "eu"

export const R2_MAX_BYTES = 8 * 1024 * 1024;
export const R2_ALLOWED_TYPES = new Set([
  "image/jpeg",
  "image/jpg",
  "image/png",
  "image/webp",
  "image/gif",
  "application/pdf",
]);

let client: S3Client | null = null;

export function isR2Configured() {
  return Boolean(ACCOUNT_ID && ACCESS_KEY_ID && SECRET_ACCESS_KEY && BUCKET && PUBLIC_URL);
}

function getEndpoint() {
  if (JURISDICTION === "eu") {
    return `https://${ACCOUNT_ID}.eu.r2.cloudflarestorage.com`;
  }
  return `https://${ACCOUNT_ID}.r2.cloudflarestorage.com`;
}

export function getR2Client() {
  if (!isR2Configured()) {
    throw new Error(
      "Cloudflare R2 is not configured. Set R2_ACCOUNT_ID, R2_ACCESS_KEY_ID, R2_SECRET_ACCESS_KEY, R2_BUCKET_NAME, and R2_PUBLIC_URL."
    );
  }
  if (!client) {
    client = new S3Client({
      region: "auto",
      endpoint: getEndpoint(),
      credentials: {
        accessKeyId: ACCESS_KEY_ID,
        secretAccessKey: SECRET_ACCESS_KEY,
      },
    });
  }
  return client;
}

export function getR2PublicUrl() {
  return PUBLIC_URL;
}

function sanitizeFilename(name: string) {
  return name.replace(/[^a-zA-Z0-9._-]/g, "_").slice(0, 120);
}

export function buildObjectKey(folder: string, filename: string) {
  const safeFolder = folder.replace(/^\/+|\/+$/g, "") || "uploads";
  const stamp = new Date().toISOString().slice(0, 10);
  return `${safeFolder}/${stamp}/${randomUUID()}-${sanitizeFilename(filename || "file")}`;
}

export function publicUrlForKey(key: string) {
  return `${PUBLIC_URL}/${key.replace(/^\//, "")}`;
}

export function keyFromPublicUrl(url: string): string | null {
  if (!PUBLIC_URL || !url?.startsWith(PUBLIC_URL + "/")) return null;
  return url.slice(PUBLIC_URL.length + 1);
}

export async function uploadObject(params: {
  key: string;
  body: Buffer | Uint8Array;
  contentType: string;
  cacheControl?: string;
}) {
  const r2 = getR2Client();
  await r2.send(
    new PutObjectCommand({
      Bucket: BUCKET,
      Key: params.key,
      Body: params.body,
      ContentType: params.contentType,
      CacheControl: params.cacheControl || "public, max-age=31536000, immutable",
    })
  );
  return publicUrlForKey(params.key);
}

export async function deleteObjectByKey(key: string) {
  if (!key || !isR2Configured()) return;
  const r2 = getR2Client();
  await r2.send(
    new DeleteObjectCommand({
      Bucket: BUCKET,
      Key: key,
    })
  );
}

export async function deleteObjectByUrl(url: string | null | undefined) {
  if (!url) return;
  const key = keyFromPublicUrl(url);
  if (!key) return;
  try {
    await deleteObjectByKey(key);
  } catch (error) {
    console.error("Failed to delete R2 object:", error);
  }
}
