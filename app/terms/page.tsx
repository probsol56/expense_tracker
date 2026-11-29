import type { Metadata } from "next";
import { LegalLink, LegalList, LegalPage, LegalSection } from "@/components/legal-page";
import { config } from "@/lib/config";
import { LEGAL_ROUTES } from "@/lib/legal";

const title = "Terms of Service";
const description = "The terms for using Wallo: your account, your data, fair use, and the limits of what we promise.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: LEGAL_ROUTES.terms },
  openGraph: { title, description, url: LEGAL_ROUTES.terms },
  twitter: { title, description },
};

export default function TermsPage() {
  const mailto = `mailto:${config.contactEmail}`;

  return (
    <LegalPage
      title={title}
      summary="By creating an account or using Wallo, you agree to these terms. Please read them along with our Privacy Policy."
    >
      <LegalSection title="The service">
        <p>
          Wallo is a tool for recording and reviewing expenses, income, transfers and loans across personal, household and
          business workspaces. It is a record-keeping tool only: it does not move money, connect to your bank, or give
          financial, tax, legal or investment advice.
        </p>
      </LegalSection>

      <LegalSection title="Your account">
        <LegalList>
          <li>You must be at least 16 years old and give a valid email address.</li>
          <li>Keep your password private. You&apos;re responsible for activity in your account.</li>
          <li>
            If you think someone else has accessed your account, change your password and tell us at{" "}
            <LegalLink href={mailto}>{config.contactEmail}</LegalLink>.
          </li>
        </LegalList>
      </LegalSection>

      <LegalSection title="Your data">
        <p>
          What you enter stays yours. You give us permission to store, process and display it only to provide Wallo to you
          and the members of your workspaces, as described in the{" "}
          <LegalLink href={LEGAL_ROUTES.privacy}>Privacy Policy</LegalLink>. You&apos;re responsible for the accuracy of your records, and for having the right to add anyone else&apos;s
          information, such as a shared bill or a loan to a friend.
        </p>
      </LegalSection>

      <LegalSection title="Shared workspaces">
        <p>
          When you invite someone into a workspace, they can see and change its records. The workspace owner decides who
          is a member. We aren&apos;t responsible for what members do with access you or the owner granted.
        </p>
      </LegalSection>

      <LegalSection title="Receipt scanning and automatic figures">
        <p>
          Receipt scanning uses an AI service and can misread amounts, dates or items. Always check scanned details
          before saving. Balances, totals and reports are calculated from what you enter and are only as accurate as those
          records. Scanning has a daily limit to keep the service fair and affordable.
        </p>
      </LegalSection>

      <LegalSection title="Acceptable use">
        <p>Don&apos;t:</p>
        <LegalList>
          <li>use Wallo for anything illegal, including fraud or money laundering;</li>
          <li>try to access other people&apos;s data or accounts, or probe, scan or break our security;</li>
          <li>overload the service, scrape it, or use automated means to create accounts;</li>
          <li>upload malware or content you have no right to share.</li>
        </LegalList>
      </LegalSection>

      <LegalSection title="Availability and changes">
        <p>
          We work to keep Wallo running and your data safe, but we can&apos;t promise uninterrupted access. We may change,
          add or remove features. If we ever plan to shut Wallo down, we&apos;ll give reasonable notice so you can get a
          copy of your data. Keeping your own copies of important financial records is still a good idea.
        </p>
      </LegalSection>

      <LegalSection title="Ending your use">
        <p>
          You can stop using Wallo and delete your account from Settings at any time. We may suspend or close an account
          that breaks these terms or puts the service or other users at risk. Where reasonable, we&apos;ll tell you first.
        </p>
      </LegalSection>

      <LegalSection title="Disclaimers and liability">
        <p>
          Wallo is provided &ldquo;as is&rdquo; and &ldquo;as available&rdquo;, without warranties of any kind, to the
          extent the law allows. We aren&apos;t liable for indirect or consequential losses, or for decisions you make based
          on figures in the app. Nothing in these terms limits any rights you have under consumer law that can&apos;t be
          waived.
        </p>
      </LegalSection>

      <LegalSection title="Changes to these terms">
        <p>
          We may update these terms. We&apos;ll change the date at the top, and for significant changes we&apos;ll let you
          know in the app or by email before they take effect. Continuing to use Wallo after that means you accept the
          updated terms.
        </p>
      </LegalSection>

      <LegalSection title="Contact">
        <p>
          Questions about these terms: <LegalLink href={mailto}>{config.contactEmail}</LegalLink>.
        </p>
      </LegalSection>
    </LegalPage>
  );
}
