import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { FaqList } from "@/components/faq-list";
import { PageHeader, Section } from "@/components/ui/section";
import { faqs } from "@/data/company";

export const metadata: Metadata = {
  title: "FAQ",
  description: "Answers on cost, timelines, SEO, editing, and how WebToGrowth works with Indian businesses.",
  alternates: { canonical: "/faq" },
};

export default function FaqPage() {
  return (
    <>
      <Breadcrumbs items={[{ label: "FAQ" }]} />
      <Section>
        <PageHeader
          eyebrow="FAQ"
          title="The questions owners ask after the sales call ends."
          description="If yours is missing, WhatsApp us. We would rather answer plainly than hide behind a PDF."
        />
        <div className="mx-auto mt-12 max-w-3xl">
          <FaqList items={faqs} />
        </div>
      </Section>
    </>
  );
}
