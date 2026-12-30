"use client";

import { removeArticle } from "@/app/actions/articles";

export function DeleteArticleButton({ id }: { id: number }) {
  return (
    <form
      action={removeArticle.bind(null, id)}
      onSubmit={(event) => {
        if (!window.confirm("Supprimer cet article ?")) {
          event.preventDefault();
        }
      }}
    >
      <button type="submit" className="admin-danger">
        Supprimer
      </button>
    </form>
  );
}
