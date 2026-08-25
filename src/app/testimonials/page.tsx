import type { Metadata } from "next";
import Image from "next/image";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { PageHeader, Section } from "@/components/ui/section";
import { testimonials } from "@/data/social-proof";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Client Testimonials",
  description: `WebToGrowth is rated ${site.rating}/5 by ${site.reviewCount} clients across India.`,
  alternates: { canonical: "/testimonials" },
};

export default function TestimonialsPage() {
  return (
    <>
      <Breadcrumbs items={[{ label: "Testimonials" }]} />
      <Section>
        <PageHeader
          eyebrow="Testimonials"
          title={`${site.rating} / 5 from operators who still reply to our WhatsApp.`}
          description={`${site.reviewCount} Google reviews (placeholder until your live profile is connected). These quotes are from shipped work.`}
        />
        <div className="mt-12 grid gap-5 md:grid-cols-2">
          {testimonials.map((t) => (
            <figure key={t.name} className="rounded-3xl border border-line bg-card p-6 shadow-sm">
              <div className="flex items-center gap-3">
                <Image src={t.image} alt={`${t.name} portrait`} width={56} height={56} className="h-14 w-14 rounded-full object-cover" />
                <figcaption>
                  <p className="font-semibold">
                    {t.name} <span className="text-xs text-success">Verified client</span>
                  </p>
                  <p className="text-sm text-muted">
                    {t.role}, {t.company}
                  </p>
                </figcaption>
              </div>
              <p className="mt-4 leading-7 text-muted">“{t.quote}”</p>
              <p className="mt-3 text-sm text-primary">{"★".repeat(t.rating)}</p>
            </figure>
          ))}
        </div>
      </Section>
    </>
  );
}
