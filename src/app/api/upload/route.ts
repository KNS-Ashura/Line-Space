import { NextResponse } from "next/server";
import { isAdminSession } from "@/lib/auth";
import { hasBlobStore, uploadArticleImage } from "@/lib/blob";

export async function POST(request: Request) {
  if (!(await isAdminSession())) {
    return NextResponse.json(
      { error: "Connexion admin requise" },
      { status: 401 },
    );
  }

  if (!hasBlobStore()) {
    return NextResponse.json(
      { error: "BLOB_READ_WRITE_TOKEN manquant" },
      { status: 503 },
    );
  }

  const formData = await request.formData();
  const file = formData.get("file");
  const domain = String(formData.get("domain") ?? "divers");

  if (!(file instanceof File)) {
    return NextResponse.json({ error: "Fichier manquant" }, { status: 400 });
  }

  try {
    const blob = await uploadArticleImage(file, domain);
    return NextResponse.json({ url: blob.url, pathname: blob.pathname });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Upload impossible";
    return NextResponse.json({ error: message }, { status: 400 });
  }
}
