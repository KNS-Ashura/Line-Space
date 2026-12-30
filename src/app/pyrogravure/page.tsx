import { Suspense } from "react";
import { DomainCatalog } from "@/components/domain-catalog";

export default function PyrogravurePage() {
  return (
    <Suspense fallback={<p className="px-6 py-12 text-muted">Chargement des articles…</p>}>
      <DomainCatalog slug="pyrogravure" />
    </Suspense>
  );
}
