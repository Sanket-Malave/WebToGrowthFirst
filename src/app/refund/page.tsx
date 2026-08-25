import type { Metadata } from "next";
import { Legal } from "@/components/legal";

export const metadata: Metadata = {
  title: "Refund Policy",
  description: "When WebToGrowth issues refunds or credits.",
  alternates: { canonical: "/refund" },
};

export default function RefundPage() {
  return (
    <Legal title="Refund Policy" updated="25 August 2026">
      <p>
        Discovery and strategy fees are non-refundable once the working session is delivered. Fixed-price website packages may
        be cancelled before design kickoff for a refund minus a 10% administration fee.
      </p>
      <p>
        After kickoff, refunds are assessed against work completed. If we miss a launch date for reasons solely on us, we credit
        professional time equal to the delay, or refund the unused portion if you choose to stop.
      </p>
      <p>
        Third-party costs (domains, ads, licences, app store fees) are non-refundable once incurred. Chargebacks without a
        conversation first are treated as a dispute under the Terms.
      </p>
    </Legal>
  );
}
