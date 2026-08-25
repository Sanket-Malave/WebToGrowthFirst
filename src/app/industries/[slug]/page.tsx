import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { ButtonLink } from "@/components/ui/button-link";
import { LeadForm } from "@/components/forms/lead-form";
import { Section } from "@/components/ui/section";
import { industries } from "@/data/industries";

export function generateStaticParams() {
  return industries.map((i) => ({ slug: i.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const i = industries.find((x) => x.slug === slug);
  if (!i) return {};
  return {
    title: `${i.title} | Industry`,
    description: i.promise,
    alternates: { canonical: `/industries/${i.slug}` },
  };
}

export default async function IndustryPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const i = industries.find((x) => x.slug === slug);
  if (!i) notFound();

  return (
    <>
      <Breadcrumbs items={[{ href: "/industries", label: "Industries" }, { label: i.title }]} />
      <Section>
        <p className="text-xs uppercase tracking-widest text-primary">{i.audience}</p>
        <h1 className="display mt-3 max-w-4xl text-4xl md:text-6xl">{i.title}</h1>
        <p className="mt-5 max-w-2xl text-lg text-muted">{i.promise}</p>
        {"pains" in i && i.pains ? (
          <div className="mt-10 grid gap-6 md:grid-cols-2">
            <div>
              <h2 className="font-semibold">What we usually walk into</h2>
              <ul className="mt-3 space-y-2 text-sm text-muted">
                {i.pains.map((p) => (
                  <li key={p}>• {p}</li>
                ))}
              </ul>
            </div>
            {"wins" in i && i.wins ? (
              <div>
                <h2 className="font-semibold">What good looks like</h2>
                <ul className="mt-3 space-y-2 text-sm text-muted">
                  {i.wins.map((p) => (
                    <li key={p}>• {p}</li>
                  ))}
                </ul>
              </div>
            ) : null}
          </div>
        ) : null}
        <div className="mt-8">
          <ButtonLink href="/quote">Get an industry-specific quote</ButtonLink>
        </div>
      </Section>
      <Section className="bg-bg-muted">
        <LeadForm intent="quote" />
      </Section>
    </>
  );
}
