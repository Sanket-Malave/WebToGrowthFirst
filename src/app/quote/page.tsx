import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { LeadForm } from "@/components/forms/lead-form";
import { PageHeader, Section } from "@/components/ui/section";

export const metadata: Metadata = {
  title: "Get a Quote",
  description: "Request a scoped WebToGrowth quote for websites, apps, SaaS, SEO, or custom software.",
  alternates: { canonical: "/quote" },
};

export default function QuotePage() {
  return (
    <>
      <Breadcrumbs items={[{ label: "Get Quote" }]} />
      <Section>
        <PageHeader
          eyebrow="Quote"
          title="A number you can take to a partner meeting."
          description="Share budget range and timeline. We return a written scope — not a surprise invoice after ‘discovery’ never ends."
        />
        <div className="mx-auto mt-12 max-w-3xl">
          <LeadForm intent="quote" />
        </div>
      </Section>
    </>
  );
}
