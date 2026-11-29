import type { Metadata } from "next";
import Link from "next/link";
import type { ReactNode } from "react";
import { ArrowLeftRight, ArrowRight, FileSpreadsheet, Landmark, Printer, Repeat, ScanLine, type LucideIcon } from "lucide-react";
import { LedgerSheet } from "@/components/landing/ledger-sheet";
import { Button } from "@/components/ui";
import { AUTH_ROUTES } from "@/lib/auth-routes";
import { config } from "@/lib/config";
import { LEGAL_ROUTES } from "@/lib/legal";
import { SIGN_UP_HREF } from "@/lib/marketing";

const title = "Wallo — Expense and loan tracker for personal, household and business money";
const description =
  "Track expenses, income, transfers and loans in a calm, ledger-style app. Scan receipts, import CSVs, set up recurring entries and print reports.";

// Served at "/" for signed-out visitors (middleware rewrite), so "/" is canonical.
export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: AUTH_ROUTES.home },
  openGraph: { title, description, url: AUTH_ROUTES.home },
  twitter: { title, description },
};

const WORKSPACES = [
  {
    name: "Personal",
    text: "Your own accounts, cards and cash: what came in, what went out, and where it went.",
  },
  {
    name: "Household",
    text: "Rent, groceries and bills for the home, kept apart from your personal spending.",
  },
  {
    name: "Business",
    text: "Sales, supplies and costs for a side business or small shop, in a ledger of their own.",
  },
] as const;

const FEATURES: readonly { icon: LucideIcon; title: string; text: string }[] = [
  {
    icon: ScanLine,
    title: "Scan a receipt",
    text: "Upload a photo or PDF and Wallo reads the merchant, date, total and line items. You check them before anything is saved.",
  },
  {
    icon: Landmark,
    title: "Pay down loans",
    text: "Record what you borrowed and from whom. Each payment lowers the outstanding balance, so you always know what's left.",
  },
  {
    icon: Repeat,
    title: "Repeat the regulars",
    text: "Set rent, salary or subscriptions to recur daily, weekly or monthly instead of typing them in again.",
  },
  {
    icon: ArrowLeftRight,
    title: "Move money between accounts",
    text: "Transfers to savings or a card count once, not as spending, so your totals stay honest.",
  },
  {
    icon: FileSpreadsheet,
    title: "Bring your spreadsheet",
    text: "Import a CSV with date, merchant and amount columns, and an optional category column.",
  },
  {
    icon: Printer,
    title: "Print the books",
    text: "Open an account ledger or an expense report for any date range, then print or export it.",
  },
];

const FAQS: readonly { question: string; answer: string }[] = [
  {
    question: "Does Wallo connect to my bank?",
    answer:
      "No. You add transactions yourself, scan a receipt, or import a CSV. You never hand over a bank login, and nothing changes in your ledger unless you put it there.",
  },
  {
    question: "Can I track a loan I'm paying off?",
    answer:
      "Yes. Add the loan with its lender and amount, then record payments against it. Wallo keeps the outstanding balance up to date and marks the loan paid when it reaches zero.",
  },
  {
    question: "Which currencies does Wallo support?",
    answer:
      "Each workspace has its own base currency: Bangladeshi taka, US dollar, euro, British pound or Canadian dollar.",
  },
  {
    question: "How accurate is receipt scanning?",
    answer:
      "It reads most clear receipts well, but it can misread a blurry or crumpled one. Wallo always shows you the details to check and edit before saving. You can scan up to 30 receipts a day.",
  },
  {
    question: "Who can see my records?",
    answer:
      "Only you. Access rules in the database itself keep every record inside its workspace. There are no ads, no analytics trackers, and your data is never sold.",
  },
  {
    question: "Can I delete my account?",
    answer: "Yes, from Settings at any time. Your workspaces and their records are deleted with it.",
  },
];

/** Structured data so search engines can show the app and its FAQ directly in results. */
function StructuredData() {
  const data = [
    {
      "@context": "https://schema.org",
      "@type": "WebApplication",
      name: "Wallo",
      url: config.siteUrl,
      applicationCategory: "FinanceApplication",
      operatingSystem: "Web",
      description,
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: FAQS.map(({ question, answer }) => ({
        "@type": "Question",
        name: question,
        acceptedAnswer: { "@type": "Answer", text: answer },
      })),
    },
  ];
  // Escape "<" so no string in the data can close the script element.
  const json = JSON.stringify(data).replace(/</g, "\\u003c");
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: json }} />;
}

const container = "mx-auto w-full max-w-6xl px-4 md:px-6 lg:px-8";

function SectionHeading({ id, eyebrow, title, children }: { id: string; eyebrow: string; title: string; children?: ReactNode }) {
  return (
    <div className="max-w-2xl">
      <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brass-strong">{eyebrow}</p>
      <h2 id={id} className="mt-4 font-display text-3xl font-semibold leading-tight sm:text-4xl">{title}</h2>
      {children ? <p className="mt-4 text-base leading-relaxed text-fg-muted">{children}</p> : null}
    </div>
  );
}

export default function LandingPage() {
  return (
    <>
      <StructuredData />
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-toast focus:rounded-md focus:bg-paper focus:px-4 focus:py-2 focus:text-fg"
      >
        Skip to content
      </a>

      <div className="bg-cover text-cover-fg">
        <header className={`${container} flex h-16 items-center justify-between`}>
          <Link href={AUTH_ROUTES.home} className="font-display text-lg font-semibold tracking-[0.3em] text-brass">
            WALLO
          </Link>
          <nav aria-label="Account" className="flex items-center gap-2">
            <Link
              href={AUTH_ROUTES.login}
              className="inline-flex h-11 items-center rounded-md px-4 text-sm font-semibold text-cover-fg transition-colors duration-150 hover:bg-cover-fg/10"
            >
              Sign in
            </Link>
            <Button asChild variant="primary" className="hidden sm:inline-flex">
              <Link href={SIGN_UP_HREF}>Create account</Link>
            </Button>
          </nav>
        </header>

        <section className={`${container} grid items-center gap-12 pb-16 pt-12 lg:grid-cols-[1.05fr_1fr] lg:gap-16 lg:pb-24 lg:pt-16`}>
          <div>
            <h1 className="font-display text-4xl font-semibold leading-[1.1] sm:text-5xl lg:text-6xl">
              An expense and loan tracker, kept like a ledger.
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-cover-muted">
              Write down what you spend, earn, move and owe, across your personal, household and business money. Wallo carries
              the balance forward, so you always know where you stand.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Button asChild variant="primary" size="lg">
                <Link href={SIGN_UP_HREF}>
                  Open your ledger
                  <ArrowRight />
                </Link>
              </Button>
              <Link
                href={AUTH_ROUTES.login}
                className="inline-flex h-12 items-center rounded-md border border-cover-fg/30 px-6 text-base font-semibold text-cover-fg transition-colors duration-150 hover:bg-cover-fg/10"
              >
                Sign in
              </Link>
            </div>
          </div>

          <div className="text-fg">
            <LedgerSheet />
          </div>
        </section>
      </div>

      <main id="main" className="bg-canvas text-fg">
        <section aria-labelledby="workspaces-title" className={`${container} py-16 lg:py-24`}>
          <SectionHeading id="workspaces-title" eyebrow="Workspaces" title="One ledger for each part of your life">
            Each workspace has its own accounts, categories and base currency, so the grocery run never ends up in the shop&apos;s
            books.
          </SectionHeading>
          <ul className="mt-12 grid gap-8 md:grid-cols-3">
            {WORKSPACES.map((workspace) => (
              <li key={workspace.name} className="border-t-2 border-brass pt-6">
                <h3 className="font-display text-xl font-semibold">{workspace.name}</h3>
                <p className="mt-2 leading-relaxed text-fg-muted">{workspace.text}</p>
              </li>
            ))}
          </ul>
        </section>

        <section aria-labelledby="features-title" className="border-y border-rule bg-paper">
          <div className={`${container} py-16 lg:py-24`}>
            <SectionHeading id="features-title" eyebrow="In the ledger" title="Less typing, cleaner books" />
            <ul className="mt-12 grid gap-x-12 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
              {FEATURES.map(({ icon: Icon, title: featureTitle, text }) => (
                <li key={featureTitle} className="flex gap-4">
                  <Icon aria-hidden size={24} className="mt-1 shrink-0 text-brass-strong" />
                  <div>
                    <h3 className="text-lg font-semibold">{featureTitle}</h3>
                    <p className="mt-2 leading-relaxed text-fg-muted">{text}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section aria-labelledby="faq-title" className={`${container} grid gap-12 py-16 lg:grid-cols-[1fr_1.4fr] lg:py-24`}>
          <div>
            <SectionHeading id="faq-title" eyebrow="Questions" title="Before you open a ledger">
              Anything else? Read the <InlineLink href={LEGAL_ROUTES.privacy}>privacy policy</InlineLink> or write to{" "}
              <InlineLink href={`mailto:${config.contactEmail}`}>{config.contactEmail}</InlineLink>.
            </SectionHeading>
          </div>
          <div className="divide-y divide-rule border-y border-rule">
            {FAQS.map(({ question, answer }) => (
              <details key={question} className="group">
                <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 py-4 text-lg font-semibold [&::-webkit-details-marker]:hidden">
                  {question}
                  <span aria-hidden className="text-2xl leading-none text-brass-strong transition-transform duration-150 group-open:rotate-45">
                    +
                  </span>
                </summary>
                <p className="max-w-prose pb-6 leading-relaxed text-fg-muted">{answer}</p>
              </details>
            ))}
          </div>
        </section>

        <section aria-labelledby="cta-title" className="bg-cover text-cover-fg">
          <div className={`${container} flex flex-col items-start gap-8 py-16 md:flex-row md:items-center md:justify-between`}>
            <div>
              <h2 id="cta-title" className="font-display text-3xl font-semibold sm:text-4xl">
                Start with today&apos;s receipt.
              </h2>
              <p className="mt-3 text-cover-muted">Create an account, pick a workspace and record your first entry.</p>
            </div>
            <Button asChild variant="primary" size="lg">
              <Link href={SIGN_UP_HREF}>
                Open your ledger
                <ArrowRight />
              </Link>
            </Button>
          </div>
        </section>
      </main>

      <footer className="bg-canvas text-fg">
        <div className={`${container} flex flex-col gap-4 py-8 text-sm text-fg-muted sm:flex-row sm:items-center sm:justify-between`}>
          <p>© {new Date().getFullYear()} Wallo</p>
          <nav aria-label="Legal" className="flex gap-6">
            <InlineLink href={LEGAL_ROUTES.privacy}>Privacy Policy</InlineLink>
            <InlineLink href={LEGAL_ROUTES.terms}>Terms of Service</InlineLink>
          </nav>
        </div>
      </footer>
    </>
  );
}

function InlineLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <Link href={href} className="font-semibold text-fg underline decoration-brass underline-offset-4 hover:decoration-fg">
      {children}
    </Link>
  );
}
