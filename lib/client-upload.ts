export type UploadedMedia = {
  url: string;
  key: string;
  contentType: string;
  size: number;
};

export async function uploadMediaFile(
  file: File,
  folder = "uploads"
): Promise<UploadedMedia> {
  const body = new FormData();
  body.append("file", file);
  body.append("folder", folder);

  const res = await fetch("/api/upload", {
    method: "POST",
    body,
  });

  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    throw new Error(data?.error || "Upload failed");
  }

  return data as UploadedMedia;
}
