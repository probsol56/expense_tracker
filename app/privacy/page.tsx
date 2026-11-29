import type { Metadata } from "next";
import { LegalLink, LegalList, LegalPage, LegalSection } from "@/components/legal-page";
import { config } from "@/lib/config";
import { LEGAL_ROUTES } from "@/lib/legal";

const title = "Privacy Policy";
const description = "What Wallo stores about you, who processes it, how long it's kept, and how to delete it.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: LEGAL_ROUTES.privacy },
  openGraph: { title, description, url: LEGAL_ROUTES.privacy },
  twitter: { title, description },
};

export default function PrivacyPage() {
  const mailto = `mailto:${config.contactEmail}`;

  return (
    <LegalPage
      title={title}
      summary="Wallo keeps your financial records so you can see them, and for nothing else. We don't sell your data, show ads, or use analytics trackers."
    >
      <LegalSection title="What we collect">
        <LegalList>
          <li>
            <strong>Account details</strong>: your email address and password, plus a name and avatar if you add them.
            Passwords are stored hashed by our authentication provider; we never see them in plain text.
          </li>
          <li>
            <strong>What you put in your ledger</strong>: workspaces, accounts, balances, transactions, line items,
            categories, merchants, notes, transfers, recurring transactions, loans and loan payments, and any CSV files
            you import.
          </li>
          <li>
            <strong>Receipts</strong>: images or PDFs you upload to scan, and the details read from them.
          </li>
          <li>
            <strong>Error reports</strong>: when something breaks, the error message and stack trace. These are set up
            to exclude your identity, cookies, request contents and the values in your ledger.
          </li>
        </LegalList>
      </LegalSection>

      <LegalSection title="How we use it">
        <p>
          Only to run Wallo: to show your records back to you and the people you share a workspace with, to scan receipts
          you ask us to scan, to build reports you open, to send sign-in and password-reset emails, and to find and fix
          bugs. We don&apos;t sell, rent or share your data for advertising, and we don&apos;t use it to profile you.
        </p>
      </LegalSection>

      <LegalSection title="Who else processes it">
        <p>We rely on a few providers, each receiving only what its job needs:</p>
        <LegalList>
          <li>
            <strong>Supabase</strong> hosts the database, sign-in and receipt file storage.
          </li>
          <li>
            <strong>Google Gemini</strong> receives a receipt when you choose to scan it, to read the merchant, date,
            amounts and items. We currently use Google&apos;s free Gemini API tier, under which{" "}
            <LegalLink href="https://ai.google.dev/gemini-api/terms">Google&apos;s terms</LegalLink> allow it to use
            submitted content to improve its products. Don&apos;t scan a receipt you aren&apos;t comfortable sharing on
            those terms; you can always enter the transaction by hand instead.
          </li>
          <li>
            <strong>Aqlyn Folio</strong> renders the reports you open, using the records for the account or categories
            and dates you choose.
          </li>
          <li>
            <strong>Sentry</strong> receives the error reports described above.
          </li>
          <li>Our hosting provider serves the app and handles the network traffic it needs.</li>
        </LegalList>
      </LegalSection>

      <LegalSection title="Shared workspaces">
        <p>
          A household or business workspace can have members. Everyone in a workspace can see and change its records,
          including receipts. Only invite people you trust with that information.
        </p>
      </LegalSection>

      <LegalSection title="Cookies and local storage">
        <p>
          We use only the cookies needed to keep you signed in. Your light or dark theme choice is saved in your
          browser&apos;s local storage. There are no analytics, advertising or tracking cookies.
        </p>
      </LegalSection>

      <LegalSection title="How long we keep it">
        <LegalList>
          <li>Your account and ledger records are kept until you delete them or your account.</li>
          <li>A receipt file that isn&apos;t attached to a saved transaction is deleted automatically after about 24 hours.</li>
          <li>Records of individual receipt scans, used to enforce the daily scan limit, are deleted after 30 days.</li>
        </LegalList>
      </LegalSection>

      <LegalSection title="Security">
        <p>
          Traffic is encrypted in transit, and access rules in the database itself limit every record to the members of
          its workspace. No system is perfectly secure, so use a strong, unique password.
        </p>
      </LegalSection>

      <LegalSection title="Your choices and rights">
        <LegalList>
          <li>You can view, edit and delete your records in the app at any time.</li>
          <li>
            You can delete your account from Settings. This removes your workspaces and their records. If you share a
            workspace with other people, remove them or leave it first, so their records aren&apos;t deleted with yours.
          </li>
          <li>
            To get a copy of your data, or to ask anything about it, email{" "}
            <LegalLink href={mailto}>{config.contactEmail}</LegalLink>. Depending on where you live, you may have further
            rights, such as to object to processing or to complain to a data protection authority.
          </li>
        </LegalList>
      </LegalSection>

      <LegalSection title="Children">
        <p>Wallo isn&apos;t meant for children under 16, and we don&apos;t knowingly collect their data.</p>
      </LegalSection>

      <LegalSection title="Changes to this policy">
        <p>
          If we change this policy in a way that matters, we&apos;ll update the date at the top and, for significant
          changes, let you know in the app or by email before they take effect.
        </p>
      </LegalSection>

      <LegalSection title="Contact">
        <p>
          Questions about your privacy: <LegalLink href={mailto}>{config.contactEmail}</LegalLink>.
        </p>
      </LegalSection>
    </LegalPage>
  );
}
