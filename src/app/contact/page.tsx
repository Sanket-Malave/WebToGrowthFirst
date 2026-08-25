import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { LeadForm } from "@/components/forms/lead-form";
import { ButtonLink } from "@/components/ui/button-link";
import { PageHeader, Section } from "@/components/ui/section";
import { site, whatsappUrl } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact WebToGrowth",
  description: `Call ${site.phone}, WhatsApp the studio, or send a project brief. Bengaluru hours ${site.hours}.`,
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  const mapSrc = `https://maps.google.com/maps?q=${encodeURIComponent(site.address)}&t=&z=14&ie=UTF8&iwloc=&output=embed`;

  return (
    <>
      <Breadcrumbs items={[{ label: "Contact" }]} />
      <Section>
        <PageHeader
          eyebrow="Contact"
          title="Tell us the number you want to move."
          description="Enquiries, bookings, or revenue. We reply the same working day — usually first on WhatsApp."
        />
        <div className="mt-12 grid gap-10 lg:grid-cols-[0.9fr_1.1fr]">
          <aside className="space-y-4 rounded-3xl border border-line bg-card p-6">
            <p>
              <strong>Phone:</strong>{" "}
              <a className="text-primary" href={site.phoneHref}>
                {site.phone}
              </a>
            </p>
            <p>
              <strong>Email:</strong>{" "}
              <a className="text-primary" href={`mailto:${site.email}`}>
                {site.email}
              </a>
            </p>
            <p>
              <strong>Studio:</strong> {site.address}
            </p>
            <p>
              <strong>Hours:</strong> {site.hours}
            </p>
            <div className="flex flex-wrap gap-2 pt-2">
              <ButtonLink href={whatsappUrl()} external>
                WhatsApp
              </ButtonLink>
              <ButtonLink href={site.phoneHref} variant="secondary" external>
                Call now
              </ButtonLink>
            </div>
            <div className="overflow-hidden rounded-2xl pt-4">
              <iframe
                title="WebToGrowth studio on Google Maps"
                src={mapSrc}
                className="h-64 w-full border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </aside>
          <LeadForm intent="contact" />
        </div>
      </Section>
    </>
  );
}
