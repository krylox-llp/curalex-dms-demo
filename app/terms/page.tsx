import type { Metadata } from "next";
import { COMPANY_ADDRESS, LegalPage } from "@/components/landing/legal-page";

export const metadata: Metadata = {
  title: "Terms of service · CuraLex - DMS",
  description: "Terms for using CuraLex - DMS, provided by Krylox LLP.",
  alternates: { canonical: "/terms" },
};

// DRAFT for legal review. Commercial terms (price, billing, SLA) belong in each customer's order form.
export default function TermsPage() {
  return (
    <LegalPage title="Terms of service" updated="29 November 2026">
      <p>
        These terms govern the use of CuraLex - DMS (&ldquo;CuraLex&rdquo;), provided by Krylox LLP
        (&ldquo;Krylox&rdquo;, &ldquo;we&rdquo;), {COMPANY_ADDRESS}. By signing in you agree to them on behalf of your
        company. If your company has signed an order form with us, the order form takes precedence where it differs.
      </p>

      <h2>1. The service</h2>
      <p>
        CuraLex lets pharmaceutical manufacturers store controlled documents and share them with exporters, with access
        control and an audit trail. Access is by invitation only. CuraLex supports, but does not replace, your quality
        management system, and your company remains responsible for its own regulatory compliance.
      </p>

      <h2>2. Accounts</h2>
      <ul>
        <li>Each person signs in with their own Google account. Accounts must not be shared.</li>
        <li>Your company admin decides who is invited, their roles, and which exporters receive documents.</li>
        <li>Tell us promptly at <a href="mailto:hello@krylox.ai">hello@krylox.ai</a> if you suspect unauthorised access.</li>
      </ul>

      <h2>3. Your content</h2>
      <ul>
        <li>Your company owns the documents it uploads. We claim no rights over them.</li>
        <li>You grant us only the permissions needed to store, process and deliver that content to the people you choose.</li>
        <li>
          You confirm you have the right to upload and share each document, and that sharing it does not breach a
          confidentiality obligation or law.
        </li>
        <li>Once you share a document and an exporter downloads it, revoking access cannot recall copies already downloaded.</li>
      </ul>

      <h2>4. Acceptable use</h2>
      <p>
        Do not use CuraLex to upload malware, unlawful or infringing material, or to try to access other companies&apos;
        data, probe or disrupt the service, or get around its limits.
      </p>

      <h2>5. Trial and fees</h2>
      <p>
        Trials are free for the agreed period. After that, fees are as set out in your order form or our invoice. Fees are
        exclusive of GST. If an invoice remains unpaid 30 days after its due date, we may suspend access after giving
        notice. Your data is not deleted during a suspension.
      </p>

      <h2>6. Availability and support</h2>
      <p>
        We work to keep CuraLex available and to fix issues promptly, but we do not guarantee uninterrupted service unless
        an order form says otherwise. We may update features. We will give notice before removing a feature your company
        relies on.
      </p>

      <h2>7. Confidentiality and data protection</h2>
      <p>
        We keep your content confidential and access it only to provide support you ask for, keep the service secure, or
        comply with the law. Our <a href="/privacy">privacy policy</a> explains how we handle personal data.
      </p>

      <h2>8. Ending the service</h2>
      <p>
        Either side can end the service with 30 days&apos; written notice, or immediately if the other side materially
        breaches these terms and does not fix the breach within 15 days. On request we will provide an export of your
        documents and audit trail, then delete your company&apos;s data within 30 days, except where the law requires us to
        keep it.
      </p>

      <h2>9. Liability</h2>
      <p>
        To the extent the law allows, neither side is liable for indirect or consequential losses, and our total liability
        in any 12 months is limited to the fees your company paid in that period. Nothing limits liability that cannot be
        limited by law.
      </p>

      <h2>10. Governing law</h2>
      <p>These terms are governed by the laws of India. The courts in Chennai, Tamil Nadu have exclusive jurisdiction.</p>

      <h2>11. Changes and contact</h2>
      <p>
        We may update these terms and will notify account holders by email before material changes take effect. Questions:{" "}
        <a href="mailto:hello@krylox.ai">hello@krylox.ai</a>.
      </p>
    </LegalPage>
  );
}
