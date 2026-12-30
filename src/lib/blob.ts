import { del, put } from "@vercel/blob";

const allowedTypes = new Set(["image/jpeg", "image/png", "image/webp"]);
const maxSize = 4.5 * 1024 * 1024;

export function hasBlobStore() {
  return Boolean(process.env.BLOB_READ_WRITE_TOKEN);
}

export function isBlobUrl(url: string) {
  return url.includes(".blob.vercel-storage.com");
}

export async function uploadArticleImage(file: File, domain: string) {
  if (!hasBlobStore()) {
    throw new Error("BLOB_READ_WRITE_TOKEN manquant");
  }

  if (!allowedTypes.has(file.type)) {
    throw new Error("Format d’image non accepté");
  }

  if (file.size > maxSize) {
    throw new Error("Image trop lourde");
  }

  const extension = file.type === "image/png" ? "png" : file.type === "image/webp" ? "webp" : "jpg";
  const pathname = `articles/${domain}/${Date.now()}.${extension}`;

  return put(pathname, file, {
    access: "public",
    addRandomSuffix: true,
  });
}

export async function deleteArticleImage(url: string) {
  if (!hasBlobStore() || !isBlobUrl(url)) {
    return;
  }

  await del(url);
}
