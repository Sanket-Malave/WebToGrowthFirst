import type { Metadata } from "next";
import { Legal } from "@/components/legal";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "How WebToGrowth collects, uses, and protects personal information.",
  alternates: { canonical: "/privacy" },
};

export default function PrivacyPage() {
  return (
    <Legal title="Privacy Policy" updated="25 August 2026">
      <p>
        WebToGrowth (“we”) processes personal data to respond to enquiries, deliver projects, and improve the site. Controller:
        {site.legalName}, {site.address}. Contact: {site.email}.
      </p>
      <p>
        We collect name, company, email, phone, project details, and technical logs (IP, user agent) for security and rate
        limiting. We do not sell personal data. Analytics and ads pixels load only if you accept optional cookies and if
        environment IDs are configured.
      </p>
      <p>
        Legal bases include contract, legitimate interests in operating a studio, and consent for newsletters. You may request
        access, correction, or deletion at {site.email}. We retain lead records for up to 36 months unless a longer period is
        required for accounting or dispute.
      </p>
      <p>
        Processors may include hosting, email, and WhatsApp Business. Transfers outside India, if any, are protected by
        appropriate contracts. This policy sits alongside the Information Technology Act, 2000 and the Digital Personal Data
        Protection Act, 2023 as they apply.
      </p>
    </Legal>
  );
}
