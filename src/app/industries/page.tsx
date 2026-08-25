import type { Metadata } from "next";
import Link from "next/link";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { PageHeader, Section } from "@/components/ui/section";
import { industries } from "@/data/industries";

export const metadata: Metadata = {
  title: "Industries We Serve",
  description:
    "Websites and software for salons, restaurants, gyms, hospitals, doctors, lawyers, real estate, hotels, schools, retail, manufacturing, startups, and creators.",
  alternates: { canonical: "/industries" },
};

export default function IndustriesPage() {
  return (
    <>
      <Breadcrumbs items={[{ label: "Industries" }]} />
      <Section>
        <PageHeader
          eyebrow="Industries"
          title="Specialists in businesses that still answer the phone."
          description="We know the objections, the peak hours, and the Google queries. Each industry page is a brief, not a slogan."
        />
        <div className="mt-12 grid gap-4 md:grid-cols-2">
          {industries.map((i) => (
            <Link key={i.slug} href={`/industries/${i.slug}`} className="rounded-3xl border border-line bg-card p-6 hover:shadow-[var(--shadow)]">
              <h2 className="text-xl font-semibold">{i.title}</h2>
              <p className="mt-2 text-sm text-muted">{i.audience}</p>
              <p className="mt-3 text-sm leading-6">{i.promise}</p>
            </Link>
          ))}
        </div>
      </Section>
    </>
  );
}
