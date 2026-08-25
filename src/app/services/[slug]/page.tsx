import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { FaqList } from "@/components/faq-list";
import { LeadForm } from "@/components/forms/lead-form";
import { ButtonLink } from "@/components/ui/button-link";
import { Eyebrow, Section } from "@/components/ui/section";
import { services } from "@/data/services";
import { site } from "@/lib/site";

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const s = services.find((x) => x.slug === slug);
  if (!s) return {};
  return {
    title: `${s.title} in India`,
    description: s.short,
    alternates: { canonical: `/services/${s.slug}` },
    openGraph: { title: `${s.title} | WebToGrowth`, description: s.short },
  };
}

export default async function ServiceDetail({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const s = services.find((x) => x.slug === slug);
  if (!s) notFound();

  const json = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: s.title,
    provider: { "@type": "Organization", name: site.name },
    description: s.short,
    areaServed: "IN",
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(json) }} />
      <Breadcrumbs items={[{ href: "/services", label: "Services" }, { label: s.title }]} />
      <Section>
        <Eyebrow>{s.eyebrow}</Eyebrow>
        <h1 className="display max-w-4xl text-4xl md:text-6xl">{s.hero}</h1>
        <p className="mt-5 max-w-2xl text-lg text-muted">{s.outcome}</p>
        <p className="mt-4 font-semibold">
          {s.priceFrom} · Timeline {s.timeline}
        </p>
        <div className="mt-6 flex gap-3">
          <ButtonLink href="/quote">Get this scoped</ButtonLink>
          <ButtonLink href="/contact" variant="secondary">
            Talk to us
          </ButtonLink>
        </div>
      </Section>
      <Section className="bg-bg-muted">
        <div className="grid gap-10 md:grid-cols-2">
          <div>
            <h2 className="text-2xl font-semibold">What you get</h2>
            <ul className="mt-4 space-y-3 text-sm leading-6 text-muted">
              {s.features.map((f) => (
                <li key={f}>• {f}</li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="text-2xl font-semibold">Why it matters</h2>
            <ul className="mt-4 space-y-3 text-sm leading-6 text-muted">
              {s.benefits.map((f) => (
                <li key={f}>• {f}</li>
              ))}
            </ul>
          </div>
        </div>
        <h2 className="mt-12 text-2xl font-semibold">Process</h2>
        <ol className="mt-4 grid gap-3 md:grid-cols-4">
          {s.process.map((step, i) => (
            <li key={step} className="rounded-2xl bg-card p-4 text-sm">
              <span className="text-primary">0{i + 1}</span>
              <p className="mt-2 font-medium">{step}</p>
            </li>
          ))}
        </ol>
      </Section>
      <Section>
        <div className="grid gap-10 lg:grid-cols-2">
          <FaqList items={s.faqs} />
          <LeadForm intent="quote" />
        </div>
      </Section>
    </>
  );
}
