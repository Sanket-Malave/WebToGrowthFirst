"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo, useState } from "react";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { PageHeader, Section } from "@/components/ui/section";
import { filters, projects } from "@/data/portfolio";

export default function PortfolioPage() {
  const [filter, setFilter] = useState("all");
  const list = useMemo(
    () => (filter === "all" ? projects : projects.filter((p) => p.filter === filter)),
    [filter],
  );

  return (
    <>
      <Breadcrumbs items={[{ label: "Portfolio" }]} />
      <Section>
        <PageHeader
          eyebrow="Portfolio"
          title="Proof you can put in a board deck."
          description="Selected launches across salons, clinics, real estate, hospitality, education, and commerce."
        />
        <div className="mt-10 flex flex-wrap justify-center gap-2" role="tablist" aria-label="Filter work">
          {filters.map((f) => (
            <button
              key={f.id}
              type="button"
              role="tab"
              aria-selected={filter === f.id}
              onClick={() => setFilter(f.id)}
              className={`rounded-full px-4 py-2 text-sm ${filter === f.id ? "bg-primary text-white" : "ring-1 ring-line"}`}
            >
              {f.label}
            </button>
          ))}
        </div>
        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {list.map((p) => (
            <Link key={p.slug} href={`/portfolio/${p.slug}`} className="overflow-hidden rounded-3xl border border-line bg-card">
              <div className="relative h-56">
                <Image src={p.image} alt={p.imageAlt} fill className="object-cover" sizes="(max-width:768px) 100vw, 50vw" />
              </div>
              <div className="p-6">
                <p className="text-xs uppercase tracking-widest text-muted">
                  {p.industry} · {p.client}
                </p>
                <h2 className="mt-2 text-xl font-semibold">{p.title}</h2>
                {p.beforeAfter && (
                  <p className="mt-2 text-sm text-muted">
                    Before: {p.beforeAfter.before} → After: {p.beforeAfter.after}
                  </p>
                )}
              </div>
            </Link>
          ))}
        </div>
      </Section>
    </>
  );
}
