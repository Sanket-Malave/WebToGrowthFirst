import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { FaqList } from "@/components/faq-list";
import { ButtonLink } from "@/components/ui/button-link";
import { PageHeader, Section } from "@/components/ui/section";
import { comparisonHeads, comparisonRows, pricingTiers } from "@/data/pricing";
import { faqs } from "@/data/company";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Pricing — Transparent Website Packages",
  description:
    "WebToGrowth packages: Starter ₹24,999, Professional ₹79,999, Premium ₹1,99,999, plus Enterprise and custom quotes.",
  alternates: { canonical: "/pricing" },
};

export default function PricingPage() {
  return (
    <>
      <Breadcrumbs items={[{ label: "Pricing" }]} />
      <Section>
        <PageHeader
          eyebrow="Pricing"
          title="Clear numbers. No ‘starts from’ games."
          description="Pick a package if your scope is a marketing site. If you need software, we quote after a working session — never from a dark pattern."
        />
        <div className="mt-14 grid gap-5 lg:grid-cols-4">
          {pricingTiers.map((t) => (
            <article
              key={t.id}
              className={cn(
                "flex flex-col rounded-3xl border p-6",
                t.featured ? "border-primary bg-primary text-white shadow-[var(--shadow)]" : "border-line bg-card",
              )}
            >
              <h2 className="text-lg font-semibold">{t.name}</h2>
              <p className={`display mt-3 text-4xl ${t.featured ? "text-white" : "text-fg"}`}>{t.price}</p>
              <p className={`mt-1 text-sm ${t.featured ? "text-white/70" : "text-muted"}`}>{t.period}</p>
              <p className={`mt-4 text-sm leading-6 ${t.featured ? "text-white/80" : "text-muted"}`}>{t.blurb}</p>
              <ul className="mt-6 flex-1 space-y-2 text-sm">
                {t.includes.map((item) => (
                  <li key={item}>• {item}</li>
                ))}
              </ul>
              <div className="mt-6">
                <ButtonLink
                  href="/quote"
                  variant={t.featured ? "secondary" : "primary"}
                  className={t.featured ? "!bg-white !text-secondary" : ""}
                >
                  {t.cta}
                </ButtonLink>
              </div>
            </article>
          ))}
        </div>
      </Section>
      <Section className="bg-bg-muted">
        <h2 className="display text-3xl">Compare at a glance</h2>
        <div className="mt-8 overflow-x-auto rounded-3xl border border-line bg-card">
          <table className="w-full min-w-[720px] text-left text-sm">
            <thead>
              <tr className="border-b border-line">
                {comparisonHeads.map((h) => (
                  <th key={h} className="px-4 py-3 font-semibold">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {comparisonRows.map((row) => (
                <tr key={row[0]} className="border-b border-line">
                  {row.map((cell, i) => (
                    <td key={`${row[0]}-${i}`} className="px-4 py-3 text-muted">
                      {cell}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-6 text-sm text-muted">Need something in between? We issue a custom quote within one working day.</p>
      </Section>
      <Section>
        <FaqList items={faqs.filter((_, i) => i < 4)} />
      </Section>
    </>
  );
}
