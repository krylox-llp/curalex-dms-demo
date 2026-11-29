import type { Metadata } from "next";
import { COMPANY_ADDRESS, LegalPage } from "@/components/landing/legal-page";

export const metadata: Metadata = {
  title: "Privacy policy · CuraLex - DMS",
  description: "How Krylox LLP collects, uses and protects personal data in CuraLex - DMS.",
  alternates: { canonical: "/privacy" },
};

// DRAFT for legal review: written against the Digital Personal Data Protection Act, 2023.
export default function PrivacyPage() {
  return (
    <LegalPage title="Privacy policy" updated="29 November 2026">
      <p>
        This policy explains how Krylox LLP (&ldquo;Krylox&rdquo;, &ldquo;we&rdquo;) handles personal data when you visit
        dms.krylox.ai, request access, or use CuraLex - DMS (&ldquo;CuraLex&rdquo;). We follow the Digital Personal Data
        Protection Act, 2023 (DPDP Act).
      </p>

      <h2>Who we are</h2>
      <p>{COMPANY_ADDRESS}. Contact: <a href="mailto:hello@krylox.ai">hello@krylox.ai</a>.</p>

      <h2>Two roles</h2>
      <ul>
        <li>
          <strong>Website, access requests and accounts:</strong> Krylox decides how this data is used and is the Data
          Fiduciary.
        </li>
        <li>
          <strong>Documents your company uploads and shares:</strong> your company controls this content. We store and
          process it only to provide the service to your company, under our <a href="/terms">terms of service</a>.
        </li>
      </ul>

      <h2>What we collect</h2>
      <h3>When you request access</h3>
      <p>Your name, work email, company, company type, and optionally your phone number and a message.</p>
      <h3>When you sign in</h3>
      <p>
        From Google: your name, email address and profile picture. We never receive or store your Google password.
      </p>
      <h3>When you use CuraLex</h3>
      <ul>
        <li>Your company, role and invitations.</li>
        <li>
          An audit trail of actions: uploads, shares, revocations, views and downloads, with who, when and any reason
          given.
        </li>
        <li>Documents and the details recorded for them (type, product, market, dates).</li>
        <li>Technical data needed to run the service securely, such as IP address and browser in server logs.</li>
      </ul>

      <h2>How we use it</h2>
      <ul>
        <li>To review your access request and contact you about CuraLex.</li>
        <li>To create your account, sign you in and enforce your company&apos;s access rules.</li>
        <li>To send service emails such as invitations.</li>
        <li>To keep the audit trail your company relies on for regulatory purposes.</li>
        <li>To secure the service, prevent abuse and fix problems.</li>
      </ul>
      <p>We do not sell personal data, use it for advertising, or read your documents except when you ask us for support.</p>

      <h2>Cookies</h2>
      <p>
        We use only the cookies needed to keep you signed in. We do not use analytics, advertising or tracking cookies.
      </p>

      <h2>Service providers</h2>
      <p>We use these providers to run CuraLex. Each processes data only on our instructions:</p>
      <ul>
        <li><strong>Supabase</strong> (on Amazon Web Services): database, authentication and file storage.</li>
        <li><strong>Vercel</strong>: application hosting.</li>
        <li><strong>Google</strong>: sign-in.</li>
        <li><strong>Resend</strong>: email delivery.</li>
      </ul>
      <p>Some of these providers may process data outside India, with safeguards as permitted under the DPDP Act.</p>

      <h2>Security</h2>
      <p>
        Data is encrypted in transit (HTTPS/TLS) and at rest. Access is limited by company and role and enforced in the
        database. Files are kept in private storage and served through links that expire after 60 seconds.
      </p>

      <h2>How long we keep it</h2>
      <ul>
        <li>Access requests: up to 2 years after our last contact, unless you become a customer.</li>
        <li>
          Account data, documents and audit trail: for as long as your company uses CuraLex. When your company leaves, we
          provide an export on request and delete its data within 30 days, except where the law requires us to keep it.
        </li>
      </ul>

      <h2>Your rights</h2>
      <p>
        Under the DPDP Act you can ask to access, correct or erase your personal data, withdraw consent, and nominate
        someone to exercise your rights. Email <a href="mailto:hello@krylox.ai">hello@krylox.ai</a>. For data inside
        your company&apos;s workspace, such as the audit trail, we may need to act together with your company admin,
        because regulated records may have to be kept.
      </p>

      <h2>Grievances</h2>
      <p>
        Write to our grievance contact at <a href="mailto:hello@krylox.ai">hello@krylox.ai</a> or the address above. We
        aim to respond within 7 working days. If you are not satisfied, you can approach the Data Protection Board of
        India.
      </p>

      <h2>Changes</h2>
      <p>We will post updates here and change the date at the top. For significant changes we will notify account holders by email.</p>
    </LegalPage>
  );
}
