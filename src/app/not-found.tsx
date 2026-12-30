import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto flex w-full max-w-5xl flex-1 flex-col justify-center gap-4 px-6 py-16">
      <p className="text-sm uppercase tracking-[0.2em] text-muted">Erreur 404</p>
      <h1 className="display text-4xl">Page introuvable</h1>
      <p className="max-w-xl text-lg leading-8 text-muted">
        Cette page n’existe pas ou l’article a été retiré.
      </p>
      <Link href="/" className="text-sm underline underline-offset-4">
        Retour à l’accueil
      </Link>
    </div>
  );
}
