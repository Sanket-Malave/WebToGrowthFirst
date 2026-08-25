import type { Metadata } from "next";
import { Legal } from "@/components/legal";

export const metadata: Metadata = {
  title: "Cancellation Policy",
  description: "How to pause or cancel a WebToGrowth engagement.",
  alternates: { canonical: "/cancellation" },
};

export default function CancellationPage() {
  return (
    <Legal title="Cancellation Policy" updated="25 August 2026">
      <p>
        Either party may cancel a project in writing. You remain responsible for work completed and committed third-party costs
        up to the notice date.
      </p>
      <p>
        Monthly retainers require 30 days’ notice. Unused hours in the notice month do not roll unless agreed. We will hand over
        repositories, credentials, and a short runbook so you are not stranded.
      </p>
      <p>Consultation bookings can be rescheduled with 12 hours’ notice. Repeated no-shows may lose complimentary slots.</p>
    </Legal>
  );
}
