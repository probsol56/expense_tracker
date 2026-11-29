import Link from "next/link";
import type { ReactNode } from "react";
import { AUTH_ROUTES } from "@/lib/auth-routes";
import { LEGAL_LAST_UPDATED, LEGAL_ROUTES } from "@/lib/legal";

const linkClass =
  "font-semibold text-ledger-ink underline underline-offset-4 decoration-ledger-brass/60 hover:decoration-ledger-brass focus-visible:outline-ledger-brass dark:text-ledger-ink-dark dark:decoration-ledger-brass-dark/60 dark:focus-visible:outline-ledger-brass-dark";

const lastUpdatedLabel = new Date(`${LEGAL_LAST_UPDATED}T00:00:00Z`).toLocaleDateString("en-US", {
  year: "numeric",
  month: "long",
  day: "numeric",
  timeZone: "UTC",
});

/** Public, signed-out frame for the privacy policy and terms: the ledger cover plus a readable ruled page. */
export function LegalPage({ title, summary, children }: { title: string; summary: string; children: ReactNode }) {
  return (
    <main className="min-h-screen bg-ledger-page px-4 py-10 dark:bg-ledger-page-dark sm:px-6 sm:py-14">
      <article className="mx-auto w-full max-w-2xl overflow-hidden rounded-2xl shadow-hover">
        <header className="bg-ledger-cover px-6 py-8 dark:bg-ledger-cover-dark sm:px-10 sm:py-10">
          <Link
            href={AUTH_ROUTES.login}
            className="font-display text-sm font-semibold tracking-[0.3em] text-ledger-brass focus-visible:outline-ledger-brass dark:text-ledger-brass-dark"
          >
            WALLO
          </Link>
          <h1 className="mt-5 font-display text-3xl font-semibold text-ledger-cover-text dark:text-ledger-cover-text-dark">
            {title}
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-ledger-cover-text/75 dark:text-ledger-cover-text-dark/75">{summary}</p>
          <p className="mt-4 text-xs uppercase tracking-wider text-ledger-cover-text/60 dark:text-ledger-cover-text-dark/60">
            Last updated <time dateTime={LEGAL_LAST_UPDATED}>{lastUpdatedLabel}</time>
          </p>
        </header>

        <div className="space-y-8 bg-ledger-paper px-6 py-8 text-[0.95rem] leading-relaxed text-ledger-ink dark:bg-ledger-paper-dark dark:text-ledger-ink-dark sm:px-10 sm:py-10">
          {children}
        </div>

        <footer className="flex flex-wrap gap-x-6 gap-y-2 border-t border-ledger-rule bg-ledger-paper px-6 py-5 text-sm dark:border-ledger-rule-dark dark:bg-ledger-paper-dark sm:px-10">
          <Link href={LEGAL_ROUTES.privacy} className={linkClass}>
            Privacy Policy
          </Link>
          <Link href={LEGAL_ROUTES.terms} className={linkClass}>
            Terms of Service
          </Link>
          <Link href={AUTH_ROUTES.login} className={linkClass}>
            Sign in
          </Link>
        </footer>
      </article>
    </main>
  );
}

export function LegalSection({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="space-y-3">
      <h2 className="font-display text-xl font-semibold">{title}</h2>
      {children}
    </section>
  );
}

export function LegalList({ children }: { children: ReactNode }) {
  return <ul className="list-disc space-y-2 pl-5 marker:text-ledger-brass dark:marker:text-ledger-brass-dark">{children}</ul>;
}

export function LegalLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <Link href={href} className={linkClass}>
      {children}
    </Link>
  );
}
