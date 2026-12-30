"use client";

import { useActionState } from "react";
import {
  createArticle,
  saveArticle,
  type ArticleFormState,
} from "@/app/actions/articles";
import type { AdminArticle } from "@/lib/queries";
import { domains } from "@/lib/site";

const initialState: ArticleFormState = {};

export function ArticleForm({ article }: { article?: AdminArticle }) {
  const action = article
    ? saveArticle.bind(null, article.id)
    : createArticle;
  const [state, formAction, pending] = useActionState(action, initialState);

  return (
    <form action={formAction} className="admin-form">
      <label>
        Univers
        <select name="domain" defaultValue={article?.domain ?? "crochet"} required>
          {domains.map((domain) => (
            <option key={domain.slug} value={domain.slug}>
              {domain.title}
            </option>
          ))}
        </select>
      </label>
      <label>
        Titre
        <input name="title" defaultValue={article?.title} required />
      </label>
      <label>
        Prix en euros
        <input
          name="price"
          type="number"
          min="0"
          step="1"
          defaultValue={article?.price ?? 0}
          required
        />
      </label>
      <label>
        Résumé court
        <input name="excerpt" defaultValue={article?.excerpt} required />
      </label>
      <label>
        Description
        <textarea
          name="description"
          rows={6}
          defaultValue={article?.description}
          required
        />
      </label>
      <label>
        Photo
        <input name="file" type="file" accept="image/jpeg,image/png,image/webp" />
      </label>
      <label>
        Texte alternatif de la photo
        <input
          name="imageAlt"
          defaultValue={article?.imageAlt}
          placeholder="Ex. Lapin crocheté pastel"
        />
      </label>
      {article ? (
        <p className="text-sm text-muted">
          Laisse la photo vide pour garder l’image actuelle.
        </p>
      ) : (
        <p className="text-sm text-muted">
          Sans photo, une image d’exemple de l’univers sera utilisée.
        </p>
      )}
      {state.error ? <p className="admin-error">{state.error}</p> : null}
      <button type="submit" disabled={pending}>
        {pending ? "Enregistrement…" : article ? "Enregistrer" : "Créer l’article"}
      </button>
    </form>
  );
}
