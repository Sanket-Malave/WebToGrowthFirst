"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo, useState } from "react";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { PageHeader, Section } from "@/components/ui/section";
import { posts } from "@/data/company";

const cats = ["All", ...Array.from(new Set(posts.map((p) => p.category)))];

export default function BlogIndex() {
  const [q, setQ] = useState("");
  const [cat, setCat] = useState("All");
  const list = useMemo(
    () =>
      posts.filter((p) => {
        const hit = `${p.title} ${p.excerpt}`.toLowerCase().includes(q.toLowerCase());
        return hit && (cat === "All" || p.category === cat);
      }),
    [q, cat],
  );

  return (
    <>
      <Breadcrumbs items={[{ label: "Blog" }]} />
      <Section>
        <PageHeader
          eyebrow="Journal"
          title="Field notes from shipping, not theory from a moodboard."
          description="SEO, conversion, and the unglamorous work that makes a site pay rent."
        />
        <div className="mx-auto mt-8 flex max-w-xl flex-col gap-3 sm:flex-row">
          <label className="sr-only" htmlFor="blog-search">
            Search articles
          </label>
          <input
            id="blog-search"
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Search articles"
            className="w-full rounded-full border border-line px-4 py-2"
          />
        </div>
        <div className="mt-4 flex flex-wrap justify-center gap-2">
          {cats.map((c) => (
            <button
              key={c}
              type="button"
              onClick={() => setCat(c)}
              className={`rounded-full px-3 py-1 text-sm ${cat === c ? "bg-primary text-white" : "ring-1 ring-line"}`}
            >
              {c}
            </button>
          ))}
        </div>
        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {list.map((p) => (
            <Link key={p.slug} href={`/blog/${p.slug}`} className="overflow-hidden rounded-3xl border border-line bg-card">
              <div className="relative h-44">
                <Image src={p.image} alt="" fill className="object-cover" sizes="(max-width:1024px) 100vw, 33vw" />
              </div>
              <div className="p-5">
                <p className="text-xs uppercase tracking-widest text-muted">
                  {p.category} · {p.read}
                </p>
                <h2 className="mt-2 font-semibold">{p.title}</h2>
                <p className="mt-2 text-sm text-muted">{p.excerpt}</p>
              </div>
            </Link>
          ))}
        </div>
      </Section>
    </>
  );
}
