import Link from "next/link";
import { domains, site } from "@/lib/site";

export function Footer() {
  return (
    <footer className="mt-auto border-t border-border bg-card">
      <div className="mx-auto grid w-full max-w-5xl gap-8 px-6 py-10 md:grid-cols-3">
        <div>
          <p className="display text-xl">{site.name}</p>
          <p className="mt-3 max-w-xs text-sm leading-6 text-muted">
            {site.description}
          </p>
        </div>

        <div>
          <p className="text-sm font-medium">Univers</p>
          <ul className="mt-3 flex flex-col gap-2 text-sm text-muted">
            {domains.map((domain) => (
              <li key={domain.slug}>
                <Link href={`/${domain.slug}`} className="hover:text-foreground">
                  {domain.title}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="text-sm font-medium">Contact</p>
          <ul className="mt-3 flex flex-col gap-2 text-sm text-muted">
            <li>
              <a href={`mailto:${site.contact.email}`} className="hover:text-foreground">
                {site.contact.email}
              </a>
            </li>
            <li>
              <a
                href={site.contact.instagramUrl}
                className="hover:text-foreground"
                target="_blank"
                rel="noreferrer"
              >
                {site.contact.instagram}
              </a>
            </li>
            <li>{site.contact.city}</li>
          </ul>
        </div>
      </div>
      <p className="border-t border-border px-6 py-4 text-center text-xs text-muted">
        © {site.name}. Tous droits réservés.
      </p>
    </footer>
  );
}
