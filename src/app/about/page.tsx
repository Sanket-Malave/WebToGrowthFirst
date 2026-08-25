import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { ButtonLink } from "@/components/ui/button-link";
import { PageHeader, Section } from "@/components/ui/section";

export const metadata: Metadata = {
  title: "About WebToGrowth",
  description: "WebToGrowth is a Bengaluru digital studio building conversion-focused websites, apps, and software for Indian businesses.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <>
      <Breadcrumbs items={[{ label: "About Us" }]} />
      <Section>
        <PageHeader
          eyebrow="About"
          title="We started because too many good businesses looked accidental online."
          description="WebToGrowth is a product-minded studio. Designers, engineers, and growth people sit in the same thread so your site does not become a game of telephone."
        />
        <div className="mx-auto mt-12 max-w-3xl space-y-5 text-lg leading-8 text-muted">
          <p>
            The founders spent years watching salons, clinics, and factories pay for ads that landed on pages that could not take a
            booking. The work looked ‘done’. The business did not move.
          </p>
          <p>
            We built a studio that treats every homepage as a product: research, copy, interface, engineering, instrumentation.
            Luxury is not more gold gradients. Luxury is how little the customer has to think.
          </p>
          <p>
            Today we ship from Bengaluru for clients across India — remote-first, with a table in Indiranagar when a whiteboard is
            faster than a Zoom.
          </p>
        </div>
        <div className="mt-10 flex justify-center gap-3">
          <ButtonLink href="/team">Meet the people</ButtonLink>
          <ButtonLink href="/careers" variant="secondary">
            Careers
          </ButtonLink>
        </div>
      </Section>
    </>
  );
}
