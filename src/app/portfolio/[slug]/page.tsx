import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { ButtonLink } from "@/components/ui/button-link";
import { Section } from "@/components/ui/section";
import { projects } from "@/data/portfolio";

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const p = projects.find((x) => x.slug === slug);
  if (!p) return {};
  return {
    title: p.title,
    description: p.summary,
    alternates: { canonical: `/portfolio/${p.slug}` },
  };
}

export default async function CaseStudy({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = projects.find((x) => x.slug === slug);
  if (!p) notFound();

  return (
    <>
      <Breadcrumbs items={[{ href: "/portfolio", label: "Portfolio" }, { label: p.client }]} />
      <Section>
        <p className="text-xs uppercase tracking-widest text-muted">
          {p.industry} · {p.year} · {p.client}
        </p>
        <h1 className="display mt-3 max-w-4xl text-4xl md:text-6xl">{p.title}</h1>
        <p className="mt-5 max-w-2xl text-lg text-muted">{p.summary}</p>
        <div className="relative mt-10 h-[420px] overflow-hidden rounded-[2rem]">
          <Image src={p.image} alt={p.imageAlt} fill className="object-cover" sizes="100vw" priority />
        </div>
        <div className="mt-12 grid gap-8 md:grid-cols-2">
          <div>
            <h2 className="text-xl font-semibold">The problem</h2>
            <p className="mt-3 text-muted leading-7">{p.challenge}</p>
          </div>
          <div>
            <h2 className="text-xl font-semibold">What we did</h2>
            <p className="mt-3 text-muted leading-7">{p.approach}</p>
          </div>
        </div>
        <h2 className="mt-12 text-xl font-semibold">Results</h2>
        <ul className="mt-4 grid gap-3 md:grid-cols-3">
          {p.results.map((r) => (
            <li key={r} className="rounded-2xl border border-line p-4 text-sm">
              {r}
            </li>
          ))}
        </ul>
        <p className="mt-8 text-sm text-muted">Technologies: {p.tech.join(" · ")}</p>
        <blockquote className="mt-10 max-w-2xl border-l-2 border-primary pl-5 text-lg">
          “{p.testimonial.quote}”
          <footer className="mt-3 text-sm text-muted">
            {p.testimonial.name}, {p.testimonial.role}
          </footer>
        </blockquote>
        <div className="mt-10">
          <ButtonLink href="/quote">Start a similar project</ButtonLink>
        </div>
      </Section>
    </>
  );
}
