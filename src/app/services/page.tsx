import type { Metadata } from "next";
import Link from "next/link";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { PageHeader, Section } from "@/components/ui/section";
import { ButtonLink } from "@/components/ui/button-link";
import { services, addOnServices } from "@/data/services";

export const metadata: Metadata = {
  title: "Services — Websites, Apps, SEO & Custom Software",
  description:
    "WebToGrowth services: UI/UX, website and app development, SEO, e-commerce, SaaS, CRM, AI, booking systems, hosting, and ongoing support.",
  alternates: { canonical: "/services" },
};

export default function ServicesPage() {
  return (
    <>
      <Breadcrumbs items={[{ label: "Services" }]} />
      <Section>
        <PageHeader
          eyebrow="Services"
          title="A full digital stack. One accountable studio."
          description="From the first wireframe to WhatsApp reminders and Search Console — we design, ship, and keep the product converting."
        />
        <div className="mt-14 grid gap-5 md:grid-cols-2">
          {services.map((s) => (
            <article key={s.slug} className="rounded-3xl border border-line bg-card p-7 shadow-sm">
              <p className="text-xs font-semibold uppercase tracking-widest text-accent">{s.eyebrow}</p>
              <h2 className="mt-2 text-2xl font-semibold">{s.title}</h2>
              <p className="mt-3 text-sm leading-6 text-muted">{s.hero}</p>
              <p className="mt-4 text-sm font-medium">
                {s.priceFrom} · {s.timeline}
              </p>
              <ul className="mt-4 space-y-2 text-sm text-muted">
                {s.benefits.map((b) => (
                  <li key={b}>• {b}</li>
                ))}
              </ul>
              <Link href={`/services/${s.slug}`} className="mt-5 inline-block text-sm font-semibold text-primary">
                Explore {s.title} →
              </Link>
            </article>
          ))}
        </div>
      </Section>
      <Section className="bg-bg-muted">
        <h2 className="display text-3xl">Always available as add-ons</h2>
        <div className="mt-6 flex flex-wrap gap-2">
          {addOnServices.map((a) => (
            <span key={a} className="rounded-full bg-card px-4 py-2 text-sm ring-1 ring-line">
              {a}
            </span>
          ))}
        </div>
        <div className="mt-10">
          <ButtonLink href="/quote">Get a service mix quote</ButtonLink>
        </div>
      </Section>
    </>
  );
}
