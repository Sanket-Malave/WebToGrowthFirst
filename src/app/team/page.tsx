import type { Metadata } from "next";
import Image from "next/image";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { PageHeader, Section } from "@/components/ui/section";
import { team } from "@/data/company";

export const metadata: Metadata = {
  title: "Team",
  description: "Design, engineering, growth, and client partners behind WebToGrowth.",
  alternates: { canonical: "/team" },
};

export default function TeamPage() {
  return (
    <>
      <Breadcrumbs items={[{ label: "Team" }]} />
      <Section>
        <PageHeader
          eyebrow="Team"
          title="Small enough to care. Senior enough to ship."
          description="You will not be passed to a bench of juniors after the pitch. The people on this page stay on the thread."
        />
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {team.map((m) => (
            <article key={m.name} className="overflow-hidden rounded-3xl border border-line bg-card">
              <div className="relative h-64">
                <Image src={m.image} alt={`${m.name}, ${m.role}`} fill className="object-cover" sizes="(max-width:1024px) 50vw, 25vw" />
              </div>
              <div className="p-5">
                <h2 className="font-semibold">{m.name}</h2>
                <p className="text-sm text-primary">{m.role}</p>
                <p className="mt-2 text-sm text-muted">{m.bio}</p>
              </div>
            </article>
          ))}
        </div>
      </Section>
    </>
  );
}
