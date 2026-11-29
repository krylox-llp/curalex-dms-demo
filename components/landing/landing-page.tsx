import Image from "next/image";
import Link from "next/link";
import { Logo } from "@/components/logo";
import { RequestAccessForm } from "@/components/landing/request-access-form";

/** Public landing page shown at "/" to signed-out visitors (dms.krylox.ai). */
export function LandingPage() {
  return (
    <div className="flex min-h-dvh flex-col bg-base text-body">
      <SiteHeader />
      <main id="main">
        <Hero />
        <Problems />
        <HowItWorks />
        <ForExporters />
        <Security />
        <Pricing />
        <Faq />
        <RequestAccess />
      </main>
      <SiteFooter />
    </div>
  );
}

const DEMO_HREF = "mailto:hello@krylox.ai?subject=CuraLex%20-%20DMS%20demo&body=Company%3A%0APreferred%20day%20and%20time%3A%0APhone%3A";

const NAV = [
  { href: "/#how-it-works", label: "How it works" },
  { href: "/#exporters", label: "For exporters" },
  { href: "/#security", label: "Security" },
  { href: "/#pricing", label: "Pricing" },
  { href: "/#faq", label: "FAQ" },
];

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-contrast-10 bg-base/90 backdrop-blur supports-[backdrop-filter]:bg-base/80">
      <div className="mx-auto flex h-16 max-w-7xl items-center gap-6 px-4 sm:px-5 md:px-8">
        <Link href="/" aria-label="CuraLex - DMS home" className="shrink-0 rounded-lumo-m focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary-50">
          <Logo size="sm" compact />
        </Link>
        <nav aria-label="Page sections" className="hidden items-center gap-1 lg:flex">
          {NAV.map((n) => (
            <Link key={n.href} href={n.href} className="rounded-lumo-m px-3 py-2 text-[0.9375rem] font-medium text-secondary hover:bg-contrast-5 hover:text-header">
              {n.label}
            </Link>
          ))}
        </nav>
        <div className="ml-auto flex items-center gap-1 sm:gap-2">
          <Link href="/login" className="btn-tertiary">Sign in</Link>
          <Link href="/#request-access" className="btn-primary">Request access</Link>
        </div>
      </div>
    </header>
  );
}

/** Close-up crops in public/landing/crop/ (scripts/landing-crops.sh), at 2x. */
const SHOTS = {
  hero: [1180, 1110],
  "documents-details": [2496, 1628],
  share: [2496, 1350],
  "exporter-access": [2496, 1052],
  "exporter-documents": [2496, 950],
  "exporter-overview": [2496, 1774],
  "audit-trail": [2496, 1774],
  "team-roles": [2496, 734],
} as const;

/** A product close-up in a soft card frame. */
function Screenshot({ shot, alt, eager = false, sizes = "(min-width: 1024px) 760px, (min-width: 640px) 100vw, 175vw", zoom = true, className = "" }: {
  shot: keyof typeof SHOTS; alt: string; eager?: boolean; sizes?: string; zoom?: boolean; className?: string;
}) {
  const [width, height] = SHOTS[shot];
  // On phones, wide screens show their left part at 175% so the text stays readable.
  return (
    <figure className={`relative overflow-hidden rounded-xl ${zoom ? "max-sm:max-h-64" : ""} bg-base shadow-[0_0_0_1px_var(--lumo-contrast-10pct),0_24px_60px_-20px_hsla(214,60%,25%,0.35)] ${className}`}>
      <Image
        src={`/landing/crop/${shot}.png`}
        alt={alt}
        width={width}
        height={height}
        sizes={sizes}
        loading={eager ? "eager" : "lazy"}
        fetchPriority={eager ? "high" : "auto"}
        className={`block h-auto ${zoom ? "w-[175%] max-w-none sm:w-full sm:max-w-full" : "w-full"}`}
      />
      {zoom && <div aria-hidden="true" className="absolute inset-y-0 right-0 w-12 bg-gradient-to-l from-base to-transparent sm:hidden" />}
    </figure>
  );
}

function Hero() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-primary-10/60 to-base">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 pb-16 pt-12 md:px-8 md:pt-20 lg:grid-cols-12 lg:gap-10 lg:pb-24">
        <div className="lg:col-span-6">
          <p className="text-sm font-semibold uppercase tracking-[0.12em] text-primary-text">Document control for pharma exports</p>
          <h1 className="mt-4 text-balance text-4xl font-bold leading-[1.08] tracking-tight text-header md:text-[3.25rem]">
            Share regulatory documents with your exporters, without losing control.
          </h1>
          <p className="mt-6 max-w-xl text-pretty text-lg leading-relaxed text-secondary">
            One place for your CoAs, CoPPs, GMP certificates and dossiers. Share the right version with each exporter for as
            long as you choose, see every view and download, and get warned before certificates expire.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a href="#request-access" className="btn-primary h-12 w-full px-6 text-[1rem] sm:w-auto">Request access</a>
            <a href={DEMO_HREF} className="btn-secondary h-12 w-full px-6 text-[1rem] sm:w-auto">Book a 20-minute demo</a>
          </div>
          <ul className="mt-8 grid grid-cols-2 gap-x-6 gap-y-2.5 text-sm text-secondary sm:flex sm:flex-wrap">
            {["Invite-only access", "Tamper-evident audit trail", "Roles from Revised Schedule M", "Built for Indian MSMEs"].map((t) => (
              <li key={t} className="flex items-center gap-2">
                <Check /> {t}
              </li>
            ))}
          </ul>
        </div>
        <div className="relative lg:col-span-6">
          <Screenshot
            eager
            shot="hero"
            zoom={false}
            sizes="(min-width: 1024px) 600px, 100vw"
            className="mx-auto max-w-xl lg:ml-auto"
            alt="Needs attention: CoPP - Kenya expires in 12 days, WHO-GMP access ends in 5 days, and an exporter still holds an older CoA version"
          />
          <div aria-hidden="true" className="absolute -bottom-12 left-2 hidden w-80 rounded-xl bg-base p-4 shadow-[0_0_0_1px_var(--lumo-contrast-10pct),0_20px_40px_-12px_hsla(214,60%,20%,0.35)] sm:block lg:-left-10">
            <div className="flex items-start gap-3">
              <span className="grid size-9 shrink-0 place-items-center rounded-full bg-success-10 text-sm font-semibold text-success-text">TP</span>
              <div className="min-w-0 text-sm">
                <p className="font-medium text-header">Tarangini Pharma Exports</p>
                <p className="mt-0.5 text-secondary">Downloaded <span className="text-body">CoPP - Kenya.pdf v1</span></p>
                <p className="mt-1 text-xs text-secondary">Logged in your audit trail · just now</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Problems() {
  const items = [
    { title: "“Which version did we send them?”", body: "CoAs and certificates go out as email attachments. Months later nobody knows which copy an exporter used in a dossier." },
    { title: "“Who forwarded our CoPP?”", body: "Files get forwarded on WhatsApp with no record of who opened or downloaded them, and no way to take access back." },
    { title: "“The GMP certificate expired mid-registration.”", body: "Expiry dates live in someone's spreadsheet, so renewals are noticed when an importer's regulator rejects the file." },
  ];
  return (
    <section aria-labelledby="problems-title" className="border-y border-contrast-10 bg-contrast-5/40">
      <div className="mx-auto max-w-7xl px-5 py-16 md:px-8">
        <h2 id="problems-title" className="text-center text-2xl font-semibold tracking-tight text-header md:text-3xl">Sound familiar?</h2>
        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {items.map((i) => (
            <div key={i.title} className="card p-6">
              <h3 className="text-lg font-semibold leading-snug text-header">{i.title}</h3>
              <p className="mt-2 text-[0.9375rem] leading-relaxed text-secondary">{i.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

const STEPS: { title: string; body: string; points: string[]; shot: keyof typeof SHOTS; alt: string }[] = [
  {
    title: "Keep every controlled document in one place",
    body: "Upload into your own folder structure. Uploading a file with the same name creates the next version, and every version stays in the history. Record the type, product, target market, issuing authority and expiry date for each document.",
    points: ["Folders, versions and full history", "Type, product, market and expiry for every document", "Filter by type, product or what's expiring"],
    shot: "documents-details",
    alt: "Documents page with a folder of certificates and the details panel for CoPP - Kenya: type, product, market, issuer, reference number, issue and expiry dates",
  },
  {
    title: "Share the exact version, for as long as you choose",
    body: "Pick files from any folder, choose the exporter and set access for 7 days, 30 days, a year or with no end date. New exporter? Invite them from the same screen by email.",
    points: ["Choose the version per file", "Per-file access duration", "Invite a new exporter while sharing"],
    shot: "share",
    alt: "Share page: two selected files with an access duration each, shared with Tarangini Pharma Exports",
  },
  {
    title: "See who opened what, and take access back",
    body: "Each exporter has a page showing what they hold, until when, and every view and download. Extend access, or revoke one file or everything, with the reason recorded.",
    points: ["Every view and download logged", "Extend or revoke in one click", "Reasons recorded for revocations"],
    shot: "exporter-access",
    alt: "Exporter page listing shared documents with access end dates, views and downloads, and revoke actions",
  },
  {
    title: "Exporters always know what's current",
    body: "Exporters see only what you shared with them, with its type and expiry date, and a clear “Superseded” badge when you have a newer version. They open files through secure, short-lived links.",
    points: ["Expiry dates and superseded versions flagged", "View or download through secure links", "Nothing visible that you didn't share"],
    shot: "exporter-documents",
    alt: "Exporter view of documents shared by Sarovan Lifesciences, with document types, expiry badges and a superseded version flagged",
  },
];

function HowItWorks() {
  return (
    <section id="how-it-works" aria-labelledby="how-title" className="scroll-mt-20">
      <div className="mx-auto max-w-7xl px-5 py-20 md:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.12em] text-primary-text">How it works</p>
          <h2 id="how-title" className="mt-3 text-3xl font-bold tracking-tight text-header md:text-4xl">From upload to exporter, under your control</h2>
        </div>
        <ol className="mt-16 flex flex-col gap-24">
          {STEPS.map((s, i) => (
            <li key={s.title} className="grid items-center gap-10 lg:grid-cols-12">
              <div className={`lg:col-span-4 ${i % 2 ? "lg:order-2" : ""}`}>
                <span className="grid size-10 place-items-center rounded-full bg-primary text-[1rem] font-semibold text-white" aria-hidden="true">{i + 1}</span>
                <h3 className="mt-4 text-2xl font-semibold leading-snug tracking-tight text-header">
                  <span className="sr-only">Step {i + 1}: </span>{s.title}
                </h3>
                <p className="mt-3 text-[1.0625rem] leading-relaxed text-secondary">{s.body}</p>
                <ul className="mt-5 flex flex-col gap-2.5">
                  {s.points.map((p) => (
                    <li key={p} className="flex items-start gap-2.5 text-[0.9375rem] text-body"><Check className="mt-0.5" /> {p}</li>
                  ))}
                </ul>
              </div>
              <Screenshot className={`lg:col-span-8 ${i % 2 ? "lg:order-1" : ""}`} shot={s.shot} alt={s.alt} />
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

function ForExporters() {
  return (
    <section id="exporters" aria-labelledby="exporters-title" className="scroll-mt-20 bg-gradient-to-b from-contrast-5/60 to-base">
      <div className="mx-auto max-w-7xl px-5 py-20 md:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <p className="text-sm font-semibold uppercase tracking-[0.12em] text-primary-text">For merchant exporters</p>
            <h2 id="exporters-title" className="mt-3 text-3xl font-bold tracking-tight text-header">Every manufacturer&apos;s documents, organised by product</h2>
            <p className="mt-4 text-[1.0625rem] leading-relaxed text-secondary">
              Manufacturers invite you by email. Group what they share into products, such as “Paracetamol 500 mg Tablets,
              Kenya”, with the finished-product and API manufacturers behind each one, and see at a glance what is missing,
              expiring or out of date before you file a registration or renewal.
            </p>
            <ul className="mt-5 flex flex-col gap-2.5">
              {["Product readiness at a glance", "Certificates expiring and access ending, flagged", "One login for all your manufacturers"].map((p) => (
                <li key={p} className="flex items-start gap-2.5 text-[0.9375rem] text-body"><Check className="mt-0.5" /> {p}</li>
              ))}
            </ul>
          </div>
          <Screenshot
            className="lg:col-span-8"
            shot="exporter-overview"
            alt="Exporter overview: product readiness, certificates expiring, access ending soon and recently received documents"
          />
        </div>
      </div>
    </section>
  );
}

function Security() {
  const features = [
    { icon: "key", title: "Invite-only, Google sign-in", body: "Only people you or CuraLex invite can sign in, with their Google account. We never see or store passwords." },
    { icon: "users", title: "Roles from Revised Schedule M", body: "Document author, QA approver, document controller, viewer and company admin. Each person can do only what their role allows." },
    { icon: "wall", title: "Each company sees only its own data", body: "Access is enforced in the database. Exporters see only documents shared with them; CuraLex staff can't open your files." },
    { icon: "chain", title: "Tamper-evident audit trail", body: "Every upload, share, revocation, view and download is recorded with who, when and why, chained so edits are detectable, and exportable to CSV." },
    { icon: "note", title: "Reasons for critical changes", body: "Deleting a document, revoking access or removing an exporter requires a reason, stored with the change." },
    { icon: "lock", title: "Private storage, short-lived links", body: "Files sit in private storage. Each view or download is checked, logged and served through a link that expires in 60 seconds." },
  ] as const;
  return (
    <section id="security" aria-labelledby="security-title" className="dark-band scroll-mt-20 bg-[hsl(216,45%,11%)] text-white">
      <div className="mx-auto max-w-7xl px-5 py-20 md:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.12em] text-[hsl(214,100%,75%)]">Security and compliance</p>
          <h2 id="security-title" className="mt-3 text-3xl font-bold tracking-tight text-white md:text-4xl">Built for regulated documents</h2>
          <p className="mt-4 text-[1.0625rem] leading-relaxed text-white/70">
            Designed around the document-control expectations of Revised Schedule M, with the audit trail inspectors ask for.
          </p>
        </div>
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((f) => (
            <div key={f.title} className="rounded-xl bg-white/[0.04] p-6 ring-1 ring-white/10">
              <span className="grid size-9 place-items-center rounded-lumo-l bg-[hsl(214,100%,60%)]/15 text-[hsl(214,100%,75%)]" aria-hidden="true">
                <Icon name={f.icon} />
              </span>
              <h3 className="mt-4 text-lg font-semibold text-white">{f.title}</h3>
              <p className="mt-2 text-[0.9375rem] leading-relaxed text-white/70">{f.body}</p>
            </div>
          ))}
        </div>
        <div className="mt-14 grid gap-8 lg:grid-cols-2">
          <div>
            <Screenshot shot="audit-trail" sizes="(min-width: 1024px) 600px, 100vw" alt="Audit trail with filters, each entry showing time, user, action, document and reason" />
            <p className="mt-3 text-center text-sm text-white/60">Audit trail with integrity check and CSV export</p>
          </div>
          <div>
            <Screenshot shot="team-roles" sizes="(min-width: 1024px) 600px, 100vw" alt="Team page listing colleagues with their roles: company admin, document author, QA approver, document controller, viewer" />
            <p className="mt-3 text-center text-sm text-white/60">Team members and their roles</p>
          </div>
        </div>
        <YourData />
        <p className="mx-auto mt-10 max-w-3xl text-center text-sm text-white/60">
          Electronic signatures and a QA approval workflow aligned with 21 CFR Part 11 and EU Annex 11 are on our roadmap.
        </p>
      </div>
    </section>
  );
}

const DATA_FACTS = [
  { icon: "lock", title: "Encrypted", body: "In transit over HTTPS/TLS and at rest with AES-256." },
  { icon: "server", title: "Managed infrastructure", body: "Database and file storage on Supabase (AWS), application on Vercel." },
  { icon: "download", title: "Your data stays yours", body: "Download any file and export the audit trail at any time. We never sell or mine your documents." },
  { icon: "exit", title: "Leave whenever you want", body: "On request we hand over a full export and delete your company's data within 30 days." },
] as const;

function YourData() {
  return (
    <div className="mt-14 rounded-2xl bg-white/[0.04] p-6 ring-1 ring-white/10 md:p-8">
      <h3 className="text-lg font-semibold text-white">Your data</h3>
      <dl className="mt-5 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {DATA_FACTS.map((d) => (
          <div key={d.title} className="flex gap-3">
            <span className="grid size-8 shrink-0 place-items-center rounded-lumo-m bg-white/10 text-[hsl(214,100%,75%)]" aria-hidden="true">
              <Icon name={d.icon} className="size-4" />
            </span>
            <div>
              <dt className="font-medium text-white">{d.title}</dt>
              <dd className="mt-1 text-sm leading-relaxed text-white/70">{d.body}</dd>
            </div>
          </div>
        ))}
      </dl>
    </div>
  );
}

const INCLUDED = [
  {
    group: "Documents",
    items: ["Folders, versions and full version history", "Document type, product, market and expiry dates", "Filters, search and a details panel for every file", "Files up to 50 MB each"],
  },
  {
    group: "Sharing",
    items: ["Share the exact version with any of your exporters", "Access for 7 days to a year, or no end date", "Extend or revoke any time, with reasons recorded", "Invite exporters by email"],
  },
  {
    group: "Visibility",
    items: ["Every exporter view and download logged", "Overview with expiring certificates and access ending", "Exporter portal organised by product", "Superseded versions flagged to exporters"],
  },
  {
    group: "Control and compliance",
    items: ["Roles based on Revised Schedule M", "Team management and user deactivation", "Tamper-evident audit trail with CSV export", "Invite-only Google sign-in, private storage"],
  },
];

function Pricing() {
  return (
    <section id="pricing" aria-labelledby="pricing-title" className="scroll-mt-20 border-t border-contrast-10">
      <div className="mx-auto max-w-7xl px-5 py-20 md:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.12em] text-primary-text">Pricing</p>
          <h2 id="pricing-title" className="mt-3 text-3xl font-bold tracking-tight text-header md:text-4xl">
            Enterprise-grade document control, without the enterprise price
          </h2>
          <p className="mt-4 text-[1.0625rem] leading-relaxed text-secondary">
            Built for MSME manufacturers and exporters. Every feature on this page is included, with no modules to unlock.
          </p>
        </div>

        <div className="mx-auto mt-12 max-w-5xl overflow-hidden rounded-2xl bg-base shadow-[0_0_0_1px_var(--lumo-contrast-10pct),0_24px_60px_-24px_hsla(214,60%,25%,0.3)]">
          <div className="flex flex-col gap-6 bg-[hsl(216,45%,13%)] px-8 py-9 text-white md:flex-row md:items-center md:justify-between md:px-10">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.12em] text-[hsl(214,100%,75%)]">One plan, everything included</p>
              <p className="mt-2 text-4xl font-bold tracking-tight sm:text-5xl">A few thousand a month.</p>
              <p className="mt-1 text-lg text-white/60">Not lakhs a year.</p>
              <p className="mt-4 max-w-xl text-[0.9375rem] text-white/75">
                Everything below is included: documents, sharing, exporter visibility, roles and the audit trail.
              </p>
            </div>
            <a href="#request-access" className="inline-flex h-12 shrink-0 items-center justify-center rounded-lumo-m bg-white px-6 text-[1rem] font-semibold text-[hsl(216,45%,13%)] transition hover:bg-white/90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white">
              Get your price
            </a>
          </div>
          <div className="grid gap-x-10 gap-y-8 px-8 py-9 sm:grid-cols-2 md:px-10 lg:grid-cols-4">
            {INCLUDED.map((g) => (
              <div key={g.group}>
                <h3 className="text-sm font-semibold uppercase tracking-wider text-header">{g.group}</h3>
                <ul className="mt-4 flex flex-col gap-3">
                  {g.items.map((i) => (
                    <li key={i} className="flex items-start gap-2.5 text-[0.9375rem] leading-snug text-body"><Check className="mt-0.5" /> {i}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
        <p className="mt-6 text-center text-sm text-secondary">
          Tell us about your company in the form below and we&apos;ll send your price. Or write to <a href="mailto:hello@krylox.ai" className="font-medium text-primary-text hover:underline">hello@krylox.ai</a>.
        </p>
      </div>
    </section>
  );
}

const FAQ = [
  { q: "How much does it cost?", a: "A few thousand rupees a month, not the lakhs a year that enterprise document systems cost, with every feature included: documents and versions, sharing, exporter activity, expiry warnings, roles and the audit trail. Request access and we'll send the price for your company." },
  { q: "Who is CuraLex - DMS for?", a: "Pharmaceutical manufacturers, especially MSMEs, who supply merchant exporters, and the exporters who need those manufacturers' documents for registrations and renewals in their target markets." },
  { q: "How do exporters join?", a: "A manufacturer invites them by email from CuraLex. The exporter signs in with that Google account and immediately sees what has been shared with them." },
  { q: "Which documents can I manage?", a: "Any file up to 50 MB: certificates of analysis, CoPPs, GMP and ISO certificates, manufacturing licences, DMFs, stability data, specifications, SOPs and more." },
  { q: "Do I need a Google account?", a: "Yes. Sign-in is with your company's Google Workspace account (a Gmail address also works). CuraLex never handles passwords." },
  { q: "Can I take back access?", a: "Yes. Revoke a single document, several, or everything for an exporter at any time, or set an end date when you share. Every change is recorded with a reason." },
  { q: "Where is our data stored, and can we take it with us?", a: "Documents and records are stored encrypted on Supabase (AWS) infrastructure. You can download any file and export the audit trail at any time, and if you leave we hand over a full export and delete your company's data within 30 days." },
  { q: "Does it replace our QMS?", a: "No. CuraLex is a controlled place to keep and share the documents your QMS produces, with access control and an audit trail around the sharing." },
];

function Faq() {
  return (
    <section id="faq" aria-labelledby="faq-title" className="scroll-mt-20 border-t border-contrast-10 bg-contrast-5/40">
      <div className="mx-auto max-w-3xl px-5 py-20 md:px-8">
        <h2 id="faq-title" className="text-center text-3xl font-bold tracking-tight text-header">Questions</h2>
        <div className="mt-10 flex flex-col gap-3">
          {FAQ.map((f) => (
            <details key={f.q} name="faq" className="group card px-5 py-4 open:pb-5">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-[1.0625rem] font-medium text-header marker:content-none">
                {f.q}
                <svg viewBox="0 0 24 24" fill="none" className="size-5 shrink-0 text-secondary transition-transform group-open:rotate-45" aria-hidden="true"><path d="M12 5v14M5 12h14" stroke="currentColor" strokeWidth="2" strokeLinecap="round" /></svg>
              </summary>
              <p className="mt-3 text-[0.9375rem] leading-relaxed text-secondary">{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

function RequestAccess() {
  return (
    <section id="request-access" aria-labelledby="request-title" className="scroll-mt-20">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 py-20 md:px-8 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <p className="text-sm font-semibold uppercase tracking-[0.12em] text-primary-text">Get started</p>
          <h2 id="request-title" className="mt-3 text-3xl font-bold tracking-tight text-header md:text-4xl">Request access</h2>
          <p className="mt-4 text-[1.0625rem] leading-relaxed text-secondary">
            CuraLex - DMS is invite-only. Tell us about your company and we&apos;ll set up your workspace.
          </p>
          <ol className="mt-8 flex flex-col gap-5">
            {[
              ["We review your request", "Usually within one working day."],
              ["We set up your company", "You get an invitation email for your Google account."],
              ["Invite your exporters or colleagues", "Upload documents and start sharing the same day."],
            ].map(([t, d], i) => (
              <li key={t} className="flex gap-4">
                <span className="grid size-8 shrink-0 place-items-center rounded-full bg-primary-10 text-sm font-semibold text-primary-text" aria-hidden="true">{i + 1}</span>
                <span>
                  <span className="block font-medium text-header">{t}</span>
                  <span className="block text-[0.9375rem] text-secondary">{d}</span>
                </span>
              </li>
            ))}
          </ol>
          <p className="mt-8 text-[0.9375rem] text-secondary">
            Want to see it first? <a href={DEMO_HREF} className="font-medium text-primary-text hover:underline">Book a 20-minute demo</a>, or write to{" "}
            <a href="mailto:hello@krylox.ai" className="font-medium text-primary-text hover:underline">hello@krylox.ai</a>.
          </p>
        </div>
        <div className="card p-6 md:p-8 lg:col-span-7">
          <RequestAccessForm />
        </div>
      </div>
    </section>
  );
}

const COMPANY = {
  name: "Krylox LLP",
  address: ["No. 104, Developed Plots, Origin Building", "2nd Floor, North Wing, Industrial Estate", "Perungudi, Chennai, Tamil Nadu 600096", "India"],
};

export function SiteFooter() {
  const columns = [
    { title: "Product", links: [["How it works", "/#how-it-works"], ["For exporters", "/#exporters"], ["Security", "/#security"], ["Pricing", "/#pricing"], ["FAQ", "/#faq"]] },
    { title: "Get started", links: [["Request access", "/#request-access"], ["Book a demo", DEMO_HREF], ["Sign in", "/login"]] },
    { title: "Legal", links: [["Privacy policy", "/privacy"], ["Terms of service", "/terms"]] },
  ];
  return (
    <footer className="border-t border-contrast-10 bg-contrast-5/40">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 py-14 md:px-8 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <Logo size="sm" />
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-secondary">
            Document control and sharing for pharmaceutical manufacturers and their exporters.
          </p>
          <address className="mt-5 text-sm not-italic leading-relaxed text-secondary">
            <span className="font-medium text-header">{COMPANY.name}</span>
            {COMPANY.address.map((l) => <span key={l} className="block">{l}</span>)}
            <a href="mailto:hello@krylox.ai" className="mt-2 block font-medium text-primary-text hover:underline">hello@krylox.ai</a>
          </address>
        </div>
        <nav aria-label="Footer" className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:col-span-8 lg:justify-items-end">
          {columns.map((c) => (
            <div key={c.title}>
              <h2 className="text-sm font-semibold text-header">{c.title}</h2>
              <ul className="mt-4 flex flex-col gap-2.5">
                {c.links.map(([label, href]) => (
                  <li key={label}>
                    {href.startsWith("/") ? (
                      <Link href={href} className="text-sm text-secondary hover:text-header">{label}</Link>
                    ) : (
                      <a href={href} className="text-sm text-secondary hover:text-header">{label}</a>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </nav>
      </div>
      <div className="border-t border-contrast-10">
        <p className="mx-auto max-w-7xl px-5 py-5 text-xs text-secondary md:px-8">
          © 2026 {COMPANY.name}. CuraLex is a product of {COMPANY.name}. All rights reserved.
        </p>
      </div>
    </footer>
  );
}

const ICONS: Record<string, string> = {
  key: "M8 20a4.5 4.5 0 100-9 4.5 4.5 0 000 9zM11.2 12.3L19.5 4M16 7.5l2.5 2.5M13.8 9.7l2 2",
  users: "M9 11a3.5 3.5 0 100-7 3.5 3.5 0 000 7zM2.5 20c.6-3.4 3.2-5.5 6.5-5.5s5.9 2.1 6.5 5.5M16 4.3a3.5 3.5 0 010 6.4M18 14.8c1.9.7 3.2 2.5 3.5 5.2",
  wall: "M4 4h16v16H4zM4 9.3h16M4 14.6h16M9 4v5.3M15 9.3v5.3M9 14.6V20",
  chain: "M10 14a4 4 0 005.7 0l3-3a4 4 0 00-5.7-5.7l-1 1M14 10a4 4 0 00-5.7 0l-3 3a4 4 0 005.7 5.7l1-1",
  note: "M6 3h9l4 4v14H6zM14 3v5h5M9 12.5h7M9 16.5h5",
  lock: "M6 11h12v10H6zM8.5 11V7.5a3.5 3.5 0 017 0V11M12 15v2",
  server: "M4 4h16v6H4zM4 14h16v6H4zM8 7h.01M8 17h.01",
  download: "M12 4v11M7.5 10.5L12 15l4.5-4.5M5 20h14",
  exit: "M14 4h5v16h-5M10 8l-4 4 4 4M6 12h10",
};

function Icon({ name, className = "size-5" }: { name: string; className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <path d={ICONS[name]} stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function Check({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={`size-4 shrink-0 text-success-text ${className}`} aria-hidden="true">
      <path d="M5 12.5l4.5 4.5L19 7.5" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
