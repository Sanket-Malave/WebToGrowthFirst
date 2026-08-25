import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { ButtonLink } from "@/components/ui/button-link";
import { PageHeader, Section } from "@/components/ui/section";
import { careers } from "@/data/company";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Careers",
  description: "Join WebToGrowth — design, engineering, and strategy roles in Bengaluru and remote India.",
  alternates: { canonical: "/careers" },
};

export default function CareersPage() {
  return (
    <>
      <Breadcrumbs items={[{ label: "Careers" }]} />
      <Section>
        <PageHeader
          eyebrow="Careers"
          title="Come for the craft. Stay because the work is real."
          description="We hire people who can argue for a simpler flow and then build it. No theatre, no infinite internships."
        />
        <div className="mt-12 space-y-4">
          {careers.map((c) => (
            <article key={c.slug} className="rounded-3xl border border-line bg-card p-6">
              <h2 className="text-xl font-semibold">{c.title}</h2>
              <p className="mt-1 text-sm text-muted">{c.type}</p>
              <p className="mt-3 text-sm leading-6 text-muted">{c.blurb}</p>
              <ButtonLink href={`mailto:${site.email}?subject=Application: ${c.title}`} className="mt-4" external>
                Apply
              </ButtonLink>
            </article>
          ))}
        </div>
      </Section>
    </>
  );
}
