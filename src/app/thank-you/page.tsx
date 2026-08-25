import type { Metadata } from "next";
import { ButtonLink } from "@/components/ui/button-link";
import { Section } from "@/components/ui/section";
import { site, whatsappUrl } from "@/lib/site";

export const metadata: Metadata = {
  title: "Thank you",
  description: "We received your WebToGrowth enquiry.",
  robots: { index: false, follow: false },
};

export default function ThankYouPage() {
  return (
    <Section>
      <div className="mx-auto max-w-xl text-center">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-success">Received</p>
        <h1 className="display mt-4 text-5xl">We have the brief. You can close the tab.</h1>
        <p className="mt-5 text-muted">
          A human will reply on your preferred channel within one working day. If it is urgent, WhatsApp {site.phone} now.
        </p>
        <div className="mt-8 flex justify-center gap-3">
          <ButtonLink href={whatsappUrl("Hi, I just sent a brief via the website.")} external>
            Continue on WhatsApp
          </ButtonLink>
          <ButtonLink href="/portfolio" variant="secondary">
            Browse work
          </ButtonLink>
        </div>
      </div>
    </Section>
  );
}
