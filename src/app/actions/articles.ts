"use server";

import { revalidatePath } from "next/cache";
import { redirect, unstable_rethrow } from "next/navigation";
import { requireAdmin } from "@/lib/auth";
import { hasBlobStore, uploadArticleImage, deleteArticleImage } from "@/lib/blob";
import { hasDatabase } from "@/lib/db";
import {
  deleteArticleById,
  getAdminArticle,
  insertArticle,
  slugTaken,
  updateArticle,
} from "@/lib/queries";
import { domains, type DomainSlug } from "@/lib/site";
import { slugify } from "@/lib/slug";

export type ArticleFormState = {
  error?: string;
};

const placeholders: Record<DomainSlug, string> = {
  crochet: "/articles/lapin-mimi.svg",
  pyrogravure: "/articles/planche-feuille.svg",
  javel: "/articles/tshirt-lune.svg",
};

function isDomain(value: string): value is DomainSlug {
  return domains.some((domain) => domain.slug === value);
}

async function uniqueSlug(domain: DomainSlug, title: string, excludeId?: number) {
  const base = slugify(title) || "article";
  let slug = base;
  let suffix = 2;

  while (await slugTaken(domain, slug, excludeId)) {
    slug = `${base}-${suffix}`;
    suffix += 1;
  }

  return slug;
}

function refreshPublicPages(domain: string, slug: string, previous?: { domain: string; slug: string }) {
  revalidatePath("/");
  revalidatePath(`/${domain}`);
  revalidatePath(`/${domain}/${slug}`);
  revalidatePath("/admin");

  if (previous && (previous.domain !== domain || previous.slug !== slug)) {
    revalidatePath(`/${previous.domain}`);
    revalidatePath(`/${previous.domain}/${previous.slug}`);
  }
}

async function readArticleForm(formData: FormData, currentImage?: string) {
  const domainValue = String(formData.get("domain") ?? "");
  const title = String(formData.get("title") ?? "").trim();
  const excerpt = String(formData.get("excerpt") ?? "").trim();
  const description = String(formData.get("description") ?? "").trim();
  const imageAlt = String(formData.get("imageAlt") ?? "").trim();
  const price = Number(formData.get("price"));
  const file = formData.get("file");

  if (!isDomain(domainValue)) {
    return { error: "Choisis un univers." };
  }

  if (!title || !excerpt || !description) {
    return { error: "Remplis le titre, le résumé et la description." };
  }

  if (!Number.isInteger(price) || price < 0) {
    return { error: "Le prix doit être un nombre entier, en euros." };
  }

  let image = currentImage ?? placeholders[domainValue];

  if (file instanceof File && file.size > 0) {
    if (!hasBlobStore()) {
      return {
        error:
          "Le stockage des photos n’est pas encore branché. Enregistre sans photo, ou ajoute BLOB_READ_WRITE_TOKEN.",
      };
    }

    const blob = await uploadArticleImage(file, domainValue);
    image = blob.url;
  }

  return {
    values: {
      domain: domainValue,
      title,
      excerpt,
      description,
      price,
      image,
      imageAlt: imageAlt || title,
    },
  };
}

export async function createArticle(
  _state: ArticleFormState,
  formData: FormData,
): Promise<ArticleFormState> {
  await requireAdmin();

  if (!hasDatabase()) {
    return { error: "La base de données n’est pas branchée." };
  }

  try {
    const parsed = await readArticleForm(formData);
    if ("error" in parsed) {
      return parsed;
    }

    const slug = await uniqueSlug(parsed.values.domain, parsed.values.title);
    const article = await insertArticle({ ...parsed.values, slug });
    refreshPublicPages(article.domain, article.slug);
    redirect("/admin");
  } catch (error) {
    unstable_rethrow(error);
    const message = error instanceof Error ? error.message : "Création impossible.";
    return { error: message };
  }
}

export async function saveArticle(
  id: number,
  _state: ArticleFormState,
  formData: FormData,
): Promise<ArticleFormState> {
  await requireAdmin();

  const current = await getAdminArticle(id);
  if (!current) {
    return { error: "Article introuvable." };
  }

  try {
    const parsed = await readArticleForm(formData, current.image);
    if ("error" in parsed) {
      return parsed;
    }

    const slug =
      parsed.values.title === current.title && parsed.values.domain === current.domain
        ? current.slug
        : await uniqueSlug(parsed.values.domain, parsed.values.title, id);

    const article = await updateArticle(id, { ...parsed.values, slug });
    if (!article) {
      return { error: "Mise à jour impossible." };
    }

    if (parsed.values.image !== current.image) {
      await deleteArticleImage(current.image);
    }

    refreshPublicPages(article.domain, article.slug, current);
    redirect("/admin");
  } catch (error) {
    unstable_rethrow(error);
    const message = error instanceof Error ? error.message : "Mise à jour impossible.";
    return { error: message };
  }
}

export async function removeArticle(id: number) {
  await requireAdmin();

  const article = await deleteArticleById(id);
  if (!article) {
    redirect("/admin");
  }

  await deleteArticleImage(article.image);
  refreshPublicPages(article.domain, article.slug);
  redirect("/admin");
}
