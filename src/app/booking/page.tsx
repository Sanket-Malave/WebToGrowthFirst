import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { LeadForm } from "@/components/forms/lead-form";
import { PageHeader, Section } from "@/components/ui/section";

export const metadata: Metadata = {
  title: "Book a Consultation",
  description: "Book a free 30-minute WebToGrowth consultation. Same-week slots for qualified projects.",
  alternates: { canonical: "/booking" },
};

export default function BookingPage() {
  return (
    <>
      <Breadcrumbs items={[{ label: "Appointment booking" }]} />
      <Section>
        <PageHeader
          eyebrow="Consultation"
          title="Thirty minutes. A whiteboard. A next step."
          description="Bring a competitor you resent and a metric you care about. Payment for the project happens after you approve the proposal — this page is a booking request, with an online payment placeholder for retainers."
        />
        <div className="mx-auto mt-10 max-w-3xl rounded-3xl border border-dashed border-primary/40 bg-primary/5 p-5 text-sm">
          Online payment placeholder: Razorpay / UPI checkout will sit here for deposits once merchant keys are added to
          the environment.
        </div>
        <div className="mx-auto mt-8 max-w-3xl">
          <LeadForm intent="booking" />
        </div>
      </Section>
    </>
  );
}
