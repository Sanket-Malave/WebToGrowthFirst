import type { Metadata } from "next";
import { Legal } from "@/components/legal";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Terms & Conditions",
  description: "Terms of use for the WebToGrowth website and services.",
  alternates: { canonical: "/terms" },
};

export default function TermsPage() {
  return (
    <Legal title="Terms & Conditions" updated="25 August 2026">
      <p>
        By using {site.url} or commissioning work from {site.legalName}, you agree to these terms. Proposals, SOWs, and invoices
        form part of the contract for paid work.
      </p>
      <p>
        We grant you a licence to use deliverables once invoices are paid. Until then, IP remains with us. Third-party assets
        (fonts, stock, plugins) remain under their own licences. You warrant that materials you supply do not infringe others’
        rights.
      </p>
      <p>
        Timelines assume timely access, content, and feedback. Delays on your side move the calendar. We are not liable for
        indirect or consequential loss. Liability is capped at fees paid in the prior three months for the relevant SOW.
      </p>
      <p>Governing law: India. Exclusive jurisdiction: courts of Bengaluru, Karnataka.</p>
    </Legal>
  );
}
