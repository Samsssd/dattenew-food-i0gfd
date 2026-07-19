import Link from "next/link";
import { signOut } from "@/app/actions/auth";

const BRAND = "DATTS FOOD";
const SUMMARY = "DATTS FOOD — Traiteur événementiel. Cuisine simple, généreuse et faite avec cœur.";
const AUTH_LABEL = "Se connecter / Créer un compte";
const NAV_ITEMS = [{"href":"#prestations","label":"Prestations"},{"href":"#parcours","label":"Le parcours"},{"href":"#philosophie","label":"Philosophie"},{"href":"#contact","label":"Contact"}] as const;
const YEAR = 2026;

export function Footer({ userLabel }: { userLabel: string | null }) {
  return (
    <footer className="border-t border-[var(--border)] bg-[var(--background)] text-[var(--foreground)]">
      <div className="mx-auto grid w-full max-w-7xl gap-10 px-4 py-12 sm:px-6 md:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)_auto] lg:px-8 lg:py-16">
        <div className="max-w-md">
          <Link className="text-base font-bold tracking-tight text-[var(--foreground)] no-underline" href="/">{BRAND}</Link>
          <p className="mt-4 text-sm leading-6 text-[var(--muted-foreground)]">{SUMMARY}</p>
        </div>
        <nav className="flex flex-col items-start gap-1" aria-label="Navigation de pied de page">
          {NAV_ITEMS.map((item) => <Link className="inline-flex min-h-10 items-center text-sm font-medium text-[var(--muted-foreground)] no-underline transition-colors hover:text-[var(--foreground)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--ring)]" key={item.href} href={item.href}>{item.label}</Link>)}
          {userLabel === null ? (
            <Link className="inline-flex min-h-10 items-center text-sm font-semibold text-[var(--foreground)] no-underline transition-opacity hover:opacity-70 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--ring)]" href="/auth">{AUTH_LABEL}</Link>
          ) : (
            <div className="mt-2 flex max-w-full flex-wrap items-center gap-x-3 gap-y-2">
              <span className="max-w-56 truncate text-sm font-medium text-[var(--foreground)]" title={userLabel}>{userLabel}</span>
              <form action={signOut}>
                <button className="inline-flex min-h-10 items-center text-sm font-semibold text-[var(--foreground)] transition-opacity hover:opacity-70 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--ring)]" type="submit">Déconnexion</button>
              </form>
            </div>
          )}
        </nav>
        <p className="text-sm text-[var(--muted-foreground)] md:text-right">© {YEAR} {BRAND}</p>
      </div>
    </footer>
  );
}
