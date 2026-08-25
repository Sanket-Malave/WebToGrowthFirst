import { ArrowRight, BadgeCheck, Shield, Sparkles, Timer, Wallet } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { ButtonLink } from "@/components/ui/button-link";
import { Eyebrow, Section } from "@/components/ui/section";
import { Counter } from "@/components/counter";
import { FaqList } from "@/components/faq-list";
import { LeadForm } from "@/components/forms/lead-form";
import { services } from "@/data/services";
import { projects } from "@/data/portfolio";
import { industries } from "@/data/industries";
import { logos, stats, testimonials } from "@/data/social-proof";
import { faqs, processSteps, techStack } from "@/data/company";
import { site, whatsappUrl } from "@/lib/site";

export default function HomePage() {
  return (
    <>
      <section className="relative overflow-hidden">
        <div className="aurora pointer-events-none absolute inset-0" />
        <div className="grid-fade pointer-events-none absolute inset-0 opacity-70" />
        <div className="container-page relative grid items-center gap-12 py-20 lg:grid-cols-[1.1fr_0.9fr] lg:py-28">
          <div className="rise">
            <p className="inline-flex items-center gap-2 rounded-full bg-white/70 px-3 py-1 text-xs font-semibold text-primary ring-1 ring-primary/15 dark:bg-slate-900/70">
              <Sparkles size={14} /> Bengaluru studio · pan-India delivery
            </p>
            <h1 className="display mt-6 text-5xl leading-[1.05] text-fg md:text-7xl">
              A website that does not just impress. It <em className="text-primary not-italic">earns</em>.
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-8 text-muted">
              WebToGrowth designs and develops conversion-grade websites, mobile apps, SaaS products, and custom
              software for businesses that are tired of looking cheaper than they are.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <ButtonLink href="/booking">Book a free consultation</ButtonLink>
              <ButtonLink href="/portfolio" variant="secondary">
                See the work
              </ButtonLink>
            </div>
            <p className="mt-6 text-sm text-muted">
              Typical enquiry lift in 90 days: <strong className="text-fg">+38%</strong> · Google rating{" "}
              <strong className="text-fg">{site.rating}/5</strong> from {site.reviewCount} reviews
            </p>
          </div>
          <div className="relative rise rounded-[2rem] border border-white/50 bg-white/50 p-4 shadow-[var(--shadow)] backdrop-blur-xl dark:border-white/10 dark:bg-slate-900/50">
            <div className="rounded-[1.4rem] bg-secondary p-6 text-white">
              <p className="text-sm text-white/70">This week’s pipeline</p>
              <p className="display mt-2 text-4xl">₹18.4L in scoped work</p>
              <div className="mt-6 grid grid-cols-2 gap-3 text-sm">
                <div className="rounded-2xl bg-white/10 p-4">
                  <p className="text-white/60">Avg. first response</p>
                  <p className="mt-1 text-xl font-semibold">11 min</p>
                </div>
                <div className="rounded-2xl bg-white/10 p-4">
                  <p className="text-white/60">Launch window</p>
                  <p className="mt-1 text-xl font-semibold">7–21 days</p>
                </div>
              </div>
            </div>
            <p className="mt-4 px-2 text-sm text-muted">
              Live pulse from active retainers — not a stock dashboard. Your numbers replace these after week one.
            </p>
          </div>
        </div>
      </section>

      <Section className="!pt-4">
        <p className="text-center text-xs font-semibold uppercase tracking-[0.2em] text-muted">
          Trusted by operators who care how the business looks after 6pm
        </p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-x-10 gap-y-4 opacity-80">
          {logos.map((logo) => (
            <span key={logo} className="text-sm font-semibold tracking-tight text-muted">
              {logo}
            </span>
          ))}
        </div>
      </Section>

      <Section className="bg-bg-muted">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <Eyebrow>Services</Eyebrow>
            <h2 className="display text-4xl md:text-5xl">Everything between a first sketch and a system that sells.</h2>
          </div>
          <Link href="/services" className="inline-flex items-center gap-2 text-sm font-semibold text-primary">
            All services <ArrowRight size={16} />
          </Link>
        </div>
        <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {services.slice(0, 6).map((s) => (
            <Link
              key={s.slug}
              href={`/services/${s.slug}`}
              className="group rounded-3xl border border-line bg-card p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-[var(--shadow)]"
            >
              <p className="text-xs font-semibold uppercase tracking-widest text-accent">{s.eyebrow}</p>
              <h3 className="mt-2 text-xl font-semibold">{s.title}</h3>
              <p className="mt-3 text-sm leading-6 text-muted">{s.short}</p>
              <p className="mt-4 text-sm font-medium text-primary">
                {s.priceFrom} · {s.timeline}
              </p>
            </Link>
          ))}
        </div>
      </Section>

      <Section>
        <Eyebrow>Portfolio</Eyebrow>
        <h2 className="display max-w-2xl text-4xl md:text-5xl">Work that moved a metric, not just a mood.</h2>
        <div className="mt-12 grid gap-6 lg:grid-cols-2">
          {projects.slice(0, 4).map((p) => (
            <Link
              key={p.slug}
              href={`/portfolio/${p.slug}`}
              className="group overflow-hidden rounded-[1.75rem] border border-line bg-card shadow-sm hover:shadow-[var(--shadow)]"
            >
              <div className="relative h-64">
                <Image
                  src={p.image}
                  alt={p.imageAlt}
                  fill
                  className="object-cover transition duration-500 group-hover:scale-105"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
              </div>
              <div className="p-6">
                <p className="text-xs uppercase tracking-widest text-muted">
                  {p.industry} · {p.year}
                </p>
                <h3 className="mt-2 text-2xl font-semibold">{p.title}</h3>
                <p className="mt-2 text-sm text-muted">{p.summary}</p>
              </div>
            </Link>
          ))}
        </div>
      </Section>

      <Section className="bg-bg-muted">
        <Eyebrow>How we work</Eyebrow>
        <h2 className="display text-4xl md:text-5xl">Five steps. No vanishing act.</h2>
        <div className="mt-12 grid gap-4 md:grid-cols-5">
          {processSteps.map((s) => (
            <div key={s.n} className="rounded-3xl border border-line bg-card p-5">
              <p className="text-sm font-semibold text-primary">{s.n}</p>
              <h3 className="mt-3 font-semibold">{s.title}</h3>
              <p className="mt-2 text-sm leading-6 text-muted">{s.body}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section>
        <div className="grid gap-10 lg:grid-cols-2">
          <div>
            <Eyebrow>Why WebToGrowth</Eyebrow>
            <h2 className="display text-4xl md:text-5xl">You are not buying pages. You are buying a quieter phone and a fuller calendar.</h2>
            <ul className="mt-8 space-y-4 text-sm leading-6 text-muted">
              <li className="flex gap-3">
                <BadgeCheck className="mt-0.5 text-success" size={18} />
                Conversion copy and UX before decoration. Pretty that does not book is a liability.
              </li>
              <li className="flex gap-3">
                <Timer className="mt-0.5 text-primary" size={18} />
                Launch windows we can defend. Marketing sites in days, systems in honest sprints.
              </li>
              <li className="flex gap-3">
                <Shield className="mt-0.5 text-accent" size={18} />
                Security, SEO, analytics, and WhatsApp — configured as a stack, not an afterthought.
              </li>
              <li className="flex gap-3">
                <Wallet className="mt-0.5 text-primary" size={18} />
                Transparent packages from ₹24,999 with a custom quote when the product is bigger than a site.
              </li>
            </ul>
          </div>
          <div className="grid grid-cols-2 gap-4">
            {stats.map((s) => (
              <div key={s.label} className="rounded-3xl border border-line bg-card p-6 shadow-sm">
                <p className="display text-4xl text-primary">
                  <Counter value={s.value} suffix={s.suffix} decimals={"decimals" in s ? s.decimals : 0} />
                </p>
                <p className="mt-2 text-sm text-muted">{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </Section>

      <Section className="bg-bg-muted">
        <Eyebrow>Technology</Eyebrow>
        <h2 className="display text-4xl">The stack behind the polish.</h2>
        <p className="mt-3 max-w-2xl text-muted">
          We pick tools that stay maintainable after we leave. No mystery plugins. No hostages.
        </p>
        <div className="mt-10 flex flex-wrap gap-3">
          {techStack.map((t) => (
            <span key={t.name} className="rounded-full bg-card px-4 py-2 text-sm ring-1 ring-line">
              {t.name}
            </span>
          ))}
        </div>
      </Section>

      <Section>
        <Eyebrow>Industries</Eyebrow>
        <h2 className="display text-4xl md:text-5xl">If your customer Googles you, we already know the page they deserved.</h2>
        <div className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {industries.map((i) => (
            <Link
              key={i.slug}
              href={`/industries/${i.slug}`}
              className="rounded-2xl border border-line bg-card px-5 py-4 transition hover:border-primary/40"
            >
              <p className="font-semibold">{i.title}</p>
              <p className="mt-1 text-sm text-muted">{i.promise}</p>
            </Link>
          ))}
        </div>
      </Section>

      <Section className="bg-bg-muted">
        <Eyebrow>Testimonials</Eyebrow>
        <h2 className="display text-4xl">Operators, not anonymous avatars.</h2>
        <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {testimonials.slice(0, 3).map((t) => (
            <figure key={t.name} className="rounded-3xl border border-line bg-card p-6 shadow-sm">
              <div className="flex items-center gap-3">
                <Image src={t.image} alt="" width={48} height={48} className="h-12 w-12 rounded-full object-cover" />
                <figcaption>
                  <p className="font-semibold">
                    {t.name}{" "}
                    {t.verified && (
                      <span className="ml-1 text-xs font-medium text-success">Verified</span>
                    )}
                  </p>
                  <p className="text-xs text-muted">
                    {t.role}, {t.company}
                  </p>
                </figcaption>
              </div>
              <p className="mt-4 text-sm leading-6 text-muted">“{t.quote}”</p>
              <p className="mt-3 text-xs text-primary">★★★★★</p>
            </figure>
          ))}
        </div>
      </Section>

      <Section>
        <Eyebrow>Case snapshots</Eyebrow>
        <div className="grid gap-6 md:grid-cols-3">
          {projects.slice(0, 3).map((p) => (
            <div key={p.slug} className="rounded-3xl border border-line p-6">
              <p className="text-sm font-semibold">{p.client}</p>
              <ul className="mt-3 space-y-2 text-sm text-muted">
                {p.results.map((r) => (
                  <li key={r}>→ {r}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </Section>

      <Section className="bg-bg-muted">
        <div className="grid gap-10 lg:grid-cols-2">
          <div>
            <Eyebrow>FAQ</Eyebrow>
            <h2 className="display text-4xl">Straight answers before you get on a call.</h2>
            <div className="mt-8">
              <FaqList items={faqs.slice(0, 5)} />
            </div>
          </div>
          <div>
            <h2 className="display text-4xl">Tell us what growth should look like.</h2>
            <p className="mt-3 text-muted">We reply on WhatsApp or phone the same working day.</p>
            <div className="mt-6">
              <LeadForm intent="contact" />
            </div>
          </div>
        </div>
      </Section>

      <Section>
        <div className="overflow-hidden rounded-[2rem] bg-secondary px-8 py-14 text-center text-white">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-accent">Limited onboarding</p>
          <h2 className="display mx-auto mt-4 max-w-2xl text-4xl md:text-5xl">
            Four new projects this month. After that, we are in the next sprint.
          </h2>
          <p className="mx-auto mt-4 max-w-lg text-white/70">
            Money-back on missed launch windows that are on us. Fast-delivery badge on scoped marketing sites.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <ButtonLink href="/quote">Get a scoped quote</ButtonLink>
            <ButtonLink href={whatsappUrl()} variant="secondary" className="!text-white !ring-white/25" external>
              WhatsApp the studio
            </ButtonLink>
          </div>
        </div>
      </Section>
    </>
  );
}
