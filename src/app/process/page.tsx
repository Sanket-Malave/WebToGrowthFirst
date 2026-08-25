import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { ButtonLink } from "@/components/ui/button-link";
import { PageHeader, Section } from "@/components/ui/section";
import { processSteps } from "@/data/company";

export const metadata: Metadata = {
  title: "Our Process",
  description: "How WebToGrowth designs, builds, launches, and optimises websites and software without a vanishing act.",
  alternates: { canonical: "/process" },
};

export default function ProcessPage() {
  return (
    <>
      <Breadcrumbs items={[{ label: "Process" }]} />
      <Section>
        <PageHeader
          eyebrow="Process"
          title="Clarity in week one. Craft until launch. Care after."
          description="You will always know who is working, what is next, and what could slip. We would rather under-promise a date than decorate a delay."
        />
        <ol className="mt-14 space-y-6">
          {processSteps.map((s) => (
            <li key={s.n} className="grid gap-4 rounded-3xl border border-line bg-card p-6 md:grid-cols-[80px_1fr]">
              <p className="display text-3xl text-primary">{s.n}</p>
              <div>
                <h2 className="text-2xl font-semibold">{s.title}</h2>
                <p className="mt-2 text-muted leading-7">{s.body}</p>
              </div>
            </li>
          ))}
        </ol>
        <div className="mt-10">
          <ButtonLink href="/booking">Walk through this on a call</ButtonLink>
        </div>
      </Section>
    </>
  );
}
