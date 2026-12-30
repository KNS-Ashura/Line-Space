import { Suspense } from "react";
import { LoginForm } from "@/components/admin/login-form";

export default function AdminLoginPage() {
  return (
    <Suspense fallback={<p className="px-6 py-12 text-muted">Chargement…</p>}>
      <section className="mx-auto flex w-full max-w-md flex-col gap-6 px-6 py-16">
        <div>
          <p className="text-xs uppercase tracking-[0.18em] text-muted">Admin</p>
          <h1 className="display mt-2 text-4xl">Connexion</h1>
          <p className="mt-3 text-muted">
            Espace réservé pour gérer les créations du site.
          </p>
        </div>
        <LoginForm />
      </section>
    </Suspense>
  );
}
