import { SiteFooter, SiteHeader } from "@/components/landing/landing-page";

/** Layout for the public legal pages (/privacy, /terms). */
export function LegalPage({ title, updated, children }: { title: string; updated: string; children: React.ReactNode }) {
  return (
    <div className="flex min-h-dvh flex-col bg-base text-body">
      <SiteHeader />
      <main id="main" className="flex-1">
        <article className="legal mx-auto max-w-3xl px-5 py-14 md:px-8 md:py-20">
          <h1 className="text-3xl font-bold tracking-tight text-header md:text-4xl">{title}</h1>
          <p className="mt-3 text-sm text-secondary">Last updated: {updated}</p>
          <div className="mt-10">{children}</div>
        </article>
      </main>
      <SiteFooter />
    </div>
  );
}

export const COMPANY_ADDRESS =
  "Krylox LLP, No. 104, Developed Plots, Origin Building, 2nd Floor, North Wing, Industrial Estate, Perungudi, Chennai, Tamil Nadu 600096, India";
