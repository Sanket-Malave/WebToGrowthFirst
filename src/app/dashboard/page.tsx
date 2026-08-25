import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { ButtonLink } from "@/components/ui/button-link";
import { PageHeader, Section } from "@/components/ui/section";

export const metadata: Metadata = {
  title: "Client Dashboard",
  description: "Placeholder client portal for WebToGrowth project status, files, and invoices.",
  robots: { index: false, follow: false },
  alternates: { canonical: "/dashboard" },
};

export default function DashboardPage() {
  return (
    <>
      <Breadcrumbs items={[{ label: "Client dashboard" }]} />
      <Section>
        <PageHeader
          eyebrow="Portal"
          title="Your project, files, and invoices — coming online."
          description="This is a secure client dashboard placeholder. Production will sit behind authentication with per-project staging links, invoices, and request tickets."
        />
        <div className="mx-auto mt-10 max-w-lg rounded-3xl border border-line bg-card p-8 text-center shadow-[var(--shadow)]">
          <p className="text-sm text-muted">Sign-in is not enabled in this public build.</p>
          <div className="mt-4 grid gap-3 text-left text-sm">
            <label className="grid gap-1">
              Email
              <input disabled className="rounded-xl border border-line px-3 py-2" placeholder="client@company.com" />
            </label>
            <label className="grid gap-1">
              Password
              <input disabled type="password" className="rounded-xl border border-line px-3 py-2" placeholder="••••••••" />
            </label>
          </div>
          <ButtonLink href="/contact" className="mt-6">
            Request portal access
          </ButtonLink>
        </div>
      </Section>
    </>
  );
}
