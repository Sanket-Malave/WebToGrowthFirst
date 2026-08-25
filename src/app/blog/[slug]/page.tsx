import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { NewsletterForm } from "@/components/forms/newsletter-form";
import { Section } from "@/components/ui/section";
import { posts } from "@/data/company";

const bodies: Record<string, string[]> = {
  "why-your-business-website-is-quietly-losing-customers": [
    "Most owners only notice the website when a relative says it looks dated. Customers notice it in the first two seconds: is this real, is this fast, and can I act without thinking?",
    "The quiet leaks are rarely ‘we need more colours’. They are a hero that talks about the company instead of the job to be done, a phone number that is an image, a form that fails on iOS, and a WhatsApp button that opens a blank chat with no context.",
    "Start with three numbers: bounce on mobile, time to first enquiry, and how many of those enquiries were actually qualified. If you cannot see those, you are decorating in the dark. That is the first thing we instrument.",
    "Then we rewrite the first screen so a stranger can answer ‘is this for me?’ and ‘what happens if I tap?’. Until those are obvious, more traffic is just a more expensive leak.",
  ],
  "salon-website-checklist-india": [
    "A salon site that cannot book is a brochure. In Indian cities, the winning salons treat Saturday colour slots like airline seats: limited, priced, and deposit-backed.",
    "Your checklist: service menu with duration and starting price, stylist profiles, a real booking calendar, WhatsApp reminders, GST-ready invoices if you take cards, and a Google Business Profile that matches the site’s NAP.",
    "Photography matters more than another slider. One honest before-and-after, shot consistently, outperforms ten stock images of smiling strangers who have never sat in your chair.",
    "If Instagram is your only storefront, you are renting attention. The site is the asset you still own when the algorithm shrugs.",
  ],
  "next-js-vs-wordpress-for-local-business": [
    "WordPress still wins when a marketing intern must publish daily and the budget cannot absorb a design system. Next.js wins when speed, SEO control, and a unique UX are part of the product.",
    "We do not pick a stack to feel modern. We pick it so the next two years of edits do not fight the architecture. A restaurant that changes a festival menu weekly has different needs than a hospital with 40 doctor profiles.",
    "Headless WordPress plus Next.js is a valid third path when editorial volume is high but the public site must feel premium. The cost is operational: two systems to keep honest.",
    "Ask us which one matches your editing reality, not which one is trending on Twitter this week.",
  ],
  "seo-for-doctors-without-spammy-city-pages": [
    "Patients search like humans: ‘knee pain specialist near Indiranagar’, not ‘best orthopedic doctor India cheap’. Pages should answer clinical intent with credentials, procedure explanations, and a booking path.",
    "Spammy city farms get filtered. Helpful doctor pages with schema, original photography, and consistent reviews compound. We write as if a peer might read it — because they will.",
    "Technical hygiene still matters: HTTPS, Core Web Vitals, unique titles, and medicalService schema. None of that replaces bedside manner on the page.",
  ],
  "what-a-2-lakh-website-should-include": [
    "At ₹2 lakh you are not buying 20 more sections. You are buying research, custom UI, conversion copy, integrations, performance, and 90 days of optimisation.",
    "You should not be paying that amount for a theme with stock icons. You should feel a difference in how the business is explained and how easily a stranger can act.",
    "If a vendor cannot show the conversion path on a whiteboard before they open Figma, keep the chequebook closed.",
  ],
  "whatsapp-on-websites-that-convert": [
    "WhatsApp is not a personality. It is a channel. Prefill the message with the page and offer so your team is not asking ‘hello?’ for the fifth time.",
    "Place it after proof, not as the only CTA. Forms still win when the lead is high-consideration and you need structured data in a CRM.",
    "Measure which pages spawn chats. If they all come from the pricing page, that is a signal your pricing is confusing — not that you need a larger green bubble.",
  ],
};

export function generateStaticParams() {
  return posts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const p = posts.find((x) => x.slug === slug);
  if (!p) return {};
  return {
    title: p.title,
    description: p.excerpt,
    alternates: { canonical: `/blog/${p.slug}` },
    openGraph: { title: p.title, description: p.excerpt, type: "article" },
  };
}

export default async function Article({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = posts.find((x) => x.slug === slug);
  if (!p) notFound();
  const related = posts.filter((x) => x.slug !== p.slug && x.category === p.category).slice(0, 2);

  return (
    <>
      <Breadcrumbs items={[{ href: "/blog", label: "Blog" }, { label: p.title }]} />
      <Section>
        <p className="text-xs uppercase tracking-widest text-muted">
          {p.category} · {p.date} · {p.read}
        </p>
        <h1 className="display mt-3 max-w-3xl text-4xl md:text-5xl">{p.title}</h1>
        <div className="relative mt-8 h-80 overflow-hidden rounded-[2rem]">
          <Image src={p.image} alt="" fill className="object-cover" sizes="100vw" priority />
        </div>
        <article className="mx-auto mt-10 max-w-2xl space-y-5 text-lg leading-8 text-muted">
          {(bodies[p.slug] ?? [p.excerpt]).map((para) => (
            <p key={para.slice(0, 24)}>{para}</p>
          ))}
        </article>
        <div className="mx-auto mt-12 max-w-2xl">
          <h2 className="font-semibold">Related</h2>
          <ul className="mt-3 space-y-2">
            {related.map((r) => (
              <li key={r.slug}>
                <Link className="text-primary" href={`/blog/${r.slug}`}>
                  {r.title}
                </Link>
              </li>
            ))}
          </ul>
          <NewsletterForm />
        </div>
      </Section>
    </>
  );
}
