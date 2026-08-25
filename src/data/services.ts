export type Service = {
  slug: string;
  title: string;
  eyebrow: string;
  short: string;
  hero: string;
  outcome: string;
  priceFrom: string;
  timeline: string;
  features: string[];
  benefits: string[];
  process: string[];
  faqs: { q: string; a: string }[];
};

export const services: Service[] = [
  {
    slug: "website-development",
    title: "Website Development",
    eyebrow: "Launch-ready digital storefronts",
    short: "High-converting websites for businesses that cannot afford to look average.",
    hero: "A website that answers, books, and sells — while you run the business.",
    outcome: "More qualified enquiries, faster load times, and a brand that feels expensive.",
    priceFrom: "From ₹24,999",
    timeline: "7–21 days",
    features: [
      "Mobile-first responsive layouts from 320px to 4K",
      "Conversion-focused structure: proof, offers, and frictionless contact",
      "WhatsApp, call, maps, and payment hooks where they convert",
      "SEO foundations: schema, headings, sitemap, Core Web Vitals",
      "CMS-friendly sections so you can update offers without a developer",
      "Analytics, Search Console, and event tracking from day one",
    ],
    benefits: [
      "Stop losing customers to competitors with cleaner sites",
      "Turn late-night browsers into next-morning bookings",
      "Own a digital asset you can scale instead of renting a template look",
    ],
    process: [
      "Discovery call and competitor teardown",
      "Information architecture and copy direction",
      "UI design, development, and QA",
      "Launch, training, and 30-day growth check-in",
    ],
    faqs: [
      {
        q: "Can you migrate my existing site without losing Google rankings?",
        a: "Yes. We map URLs, set 301s, preserve metadata, and submit a fresh sitemap so equity is protected.",
      },
      {
        q: "Do you write the copy or should we?",
        a: "We lead with conversion copy. You approve tone and facts. No lorem ipsum ships to production.",
      },
    ],
  },
  {
    slug: "ui-ux-design",
    title: "UI/UX Design",
    eyebrow: "Interfaces people trust instantly",
    short: "Research-backed design systems that feel like Linear and convert like a landing page.",
    hero: "Design that looks premium and quietly guides people to say yes.",
    outcome: "Higher completion rates on forms, bookings, and checkouts.",
    priceFrom: "From ₹39,999",
    timeline: "10–20 days",
    features: [
      "User flows for enquiry, booking, and purchase",
      "Design systems with type, color, elevation, and components",
      "Interactive prototypes before a line of production code",
      "Accessibility from contrast to keyboard paths",
      "Micro-interactions that feel expensive, never noisy",
    ],
    benefits: [
      "Fewer support calls because the product explains itself",
      "A visual language your team can reuse across campaigns",
      "Stakeholder alignment before expensive engineering starts",
    ],
    process: ["Research & audit", "Wireframes", "High-fidelity UI", "Prototype & handoff"],
    faqs: [
      {
        q: "Do you only design, or also build?",
        a: "Both. Most clients keep design and engineering under one roof so nothing is lost in translation.",
      },
    ],
  },
  {
    slug: "app-development",
    title: "Mobile App Development",
    eyebrow: "Android & iOS that people keep",
    short: "Native-quality Flutter and React Native apps with real backend systems behind them.",
    hero: "Put your service in your customer’s pocket — bookings, orders, and loyalty included.",
    outcome: "Repeat usage, push-driven retention, and a product you can actually support.",
    priceFrom: "From ₹1,49,999",
    timeline: "6–14 weeks",
    features: [
      "Flutter or React Native with store-ready builds",
      "Auth, payments, notifications, and offline-friendly states",
      "Admin panels so operations is not trapped in a spreadsheet",
      "Play Store and App Store submission support",
      "Crash reporting and release pipelines",
    ],
    benefits: [
      "Own the customer relationship instead of renting it from social apps",
      "Automate reminders that used to live in a receptionist’s notebook",
      "Ship one codebase to Android and iOS without looking like a hybrid afterthought",
    ],
    process: ["Product workshop", "UX & architecture", "Sprint delivery", "Store launch"],
    faqs: [
      {
        q: "Native or cross-platform?",
        a: "Most business apps ship faster and cheaper on Flutter or React Native. We recommend native only when the product truly needs it.",
      },
    ],
  },
  {
    slug: "seo",
    title: "SEO & Growth",
    eyebrow: "Be found when money is searching",
    short: "Technical SEO, content, and local ranking systems built for Indian search behaviour.",
    hero: "Rank for the searches that already have purchase intent.",
    outcome: "Organic enquiries that do not vanish when you pause ads.",
    priceFrom: "From ₹14,999 / month",
    timeline: "90-day growth sprints",
    features: [
      "Technical audit: speed, indexation, schema, cannibalisation",
      "Local SEO for Maps, NAP consistency, and review velocity",
      "Service and city pages that sound human, not stuffed",
      "Search Console, Analytics, and monthly opportunity reports",
      "Internal linking and content that supports conversion pages",
    ],
    benefits: [
      "Lower cost per lead over time versus ads-only growth",
      "Authority that compounds instead of resetting every month",
      "Pages that rank and convert, not blog posts that sit unread",
    ],
    process: ["Baseline audit", "Fix foundations", "Publish & earn", "Iterate on winners"],
    faqs: [
      {
        q: "How fast will we rank #1?",
        a: "Nobody ethical promises overnight #1. We set 30/60/90-day milestones around indexation, rankings for money terms, and enquiry volume.",
      },
    ],
  },
  {
    slug: "ecommerce",
    title: "E-commerce Stores",
    eyebrow: "Catalogues that checkout",
    short: "Shopify, custom Next.js stores, and payment-ready catalogues with operations in mind.",
    hero: "A store that loads fast, looks premium, and does not leak carts.",
    outcome: "Higher average order value and fewer abandoned checkouts.",
    priceFrom: "From ₹49,999",
    timeline: "14–30 days",
    features: [
      "Product architecture, filters, and search that feel instant",
      "Razorpay, Stripe, UPI, COD rules, and GST-ready invoices",
      "Abandoned cart recovery via WhatsApp and email",
      "Shipping, inventory, and order status without chaos",
      "Performance budgets so sale-day traffic does not melt the site",
    ],
    benefits: [
      "Turn Instagram curiosity into completed orders",
      "Stop losing buyers to confusing checkout flows",
      "Run campaigns on a store that can actually take the hit",
    ],
    process: ["Catalogue strategy", "Store design", "Payments & ops", "Launch & ads-ready QA"],
    faqs: [
      {
        q: "Shopify or custom?",
        a: "Shopify wins when you need speed to market. Custom Next.js wins when you need unique UX, complex pricing, or deeper SEO control. We advise, then build.",
      },
    ],
  },
  {
    slug: "saas-applications",
    title: "SaaS Applications",
    eyebrow: "Products, not brochures",
    short: "Multi-tenant web apps with billing, roles, and the boring reliability startups skip.",
    hero: "Ship a product your first 50 customers will not outgrow in a month.",
    outcome: "A stable core: auth, billing, dashboards, and an architecture you can hire into.",
    priceFrom: "From ₹2,49,999",
    timeline: "8–16 weeks",
    features: [
      "Auth, roles, organisations, and audit-friendly activity",
      "Subscription billing and usage metering",
      "Admin, customer, and operator surfaces",
      "API design, documentation, and staging environments",
      "Observability: logs, errors, and uptime discipline",
    ],
    benefits: [
      "Stop stitching no-code tools that break at 200 users",
      "Raise and sell with a product that looks funded",
      "Keep IP in a codebase your team can extend",
    ],
    process: ["MVP scope lock", "Architecture", "Build in slices", "Hardening & launch"],
    faqs: [
      {
        q: "Will you stay after launch?",
        a: "Yes. We offer retainers for roadmap, SRE-lite support, and feature sprints so you are not abandoned at v1.",
      },
    ],
  },
  {
    slug: "crm-erp",
    title: "CRM & ERP Systems",
    eyebrow: "Operations without spreadsheet theatre",
    short: "Custom CRM and ERP modules for teams drowning in WhatsApp forwards and Excel versions.",
    hero: "One system of record for leads, inventory, invoices, and follow-ups.",
    outcome: "Fewer dropped leads, cleaner books, and managers who can finally see the truth.",
    priceFrom: "From ₹1,79,999",
    timeline: "8–18 weeks",
    features: [
      "Lead pipelines with reminders and assignment rules",
      "Inventory, purchase, and basic manufacturing flows",
      "Role-based access for sales, accounts, and operations",
      "GST-aware invoicing hooks and exportable reports",
      "WhatsApp and email touchpoints from inside the CRM",
    ],
    benefits: [
      "Stop losing ₹ lakhs of pipeline in someone’s phone",
      "Replace five tools with one flow your staff will actually use",
      "Make audits and month-end less of a forensic exercise",
    ],
    process: ["Process mapping", "Module design", "Data migration", "Training & hypercare"],
    faqs: [
      {
        q: "Can this talk to Tally / Zoho / our current stack?",
        a: "Usually yes via APIs or scheduled sync. We map what must be source-of-truth before we integrate.",
      },
    ],
  },
  {
    slug: "ai-applications",
    title: "AI-powered Applications",
    eyebrow: "Automation with a human override",
    short: "OpenAI-powered assistants, lead qualifiers, and internal copilots wired into your real data.",
    hero: "Use AI to answer faster — without letting it invent your prices or policies.",
    outcome: "Hours returned to your team and a customer experience that feels 24/7.",
    priceFrom: "From ₹89,999",
    timeline: "3–8 weeks",
    features: [
      "Lead qualification bots trained on your offers and FAQs",
      "Document Q&A over your SOPs — not the open internet",
      "Human handoff to WhatsApp or a human inbox",
      "Usage limits, logging, and prompt-injection hygiene",
      "Dashboards for cost, quality, and escalation rate",
    ],
    benefits: [
      "Respond in seconds without hiring a night-shift team",
      "Keep brand voice consistent across every first reply",
      "Capture intent even when your staff is with a client",
    ],
    process: ["Use-case filter", "Knowledge prep", "Guardrails", "Pilot then scale"],
    faqs: [
      {
        q: "Will it hallucinate?",
        a: "Ungrounded chatbots will. We retrieve from your content, refuse when unsure, and log every answer you might need to defend.",
      },
    ],
  },
  {
    slug: "booking-systems",
    title: "Booking & Appointment Systems",
    eyebrow: "Calendars that fill themselves",
    short: "Salon, clinic, hotel, and service bookings with reminders, deposits, and staff schedules.",
    hero: "Let customers book at 11:47 PM without calling anyone.",
    outcome: "Fewer no-shows, fuller days, and a front desk that is not a bottleneck.",
    priceFrom: "From ₹59,999",
    timeline: "2–6 weeks",
    features: [
      "Real-time slots, staff, rooms, or tables",
      "Deposits and cancellation windows",
      "WhatsApp and SMS reminders",
      "Google Calendar and Maps-friendly details",
      "Owner dashboards for utilisation",
    ],
    benefits: [
      "Recover revenue currently leaking through missed calls",
      "Reduce no-shows with deposits and timed reminders",
      "See which services and staff actually make money",
    ],
    process: ["Rules workshop", "UX for the booker", "Staff tooling", "Go-live with reminders"],
    faqs: [
      {
        q: "Can this replace Fresha / Practo / our hotel PMS?",
        a: "Sometimes as a full replacement, sometimes as a prettier booking layer. We recommend based on how complex your operations really are.",
      },
    ],
  },
  {
    slug: "custom-software",
    title: "Custom Software",
    eyebrow: "When off-the-shelf fights your process",
    short: "Bespoke web systems, portals, and automation for manufacturers, schools, and growing teams.",
    hero: "Software shaped around how you actually work — not the other way around.",
    outcome: "A system staff will use because it matches their day, not a vendor’s demo.",
    priceFrom: "From ₹1,99,999",
    timeline: "6–20 weeks",
    features: [
      "Discovery that maps exceptions, not just happy paths",
      "Web portals for vendors, students, patients, or field staff",
      "Automation of reports, alerts, and approvals",
      "Secure hosting, backups, and access control",
      "Handover documentation your next hire can read",
    ],
    benefits: [
      "Stop paying for 80% of a product you do not use",
      "Encode your competitive process instead of copying a competitor’s tool",
      "Scale headcount slower because software carries the repetitive load",
    ],
    process: ["Process archaeology", "Build vs buy decision", "Iterative delivery", "Stabilise & train"],
    faqs: [
      {
        q: "Who owns the code?",
        a: "You do, under a clear IP clause. We do not hostage your product behind an unexplained black box.",
      },
    ],
  },
  {
    slug: "maintenance-support",
    title: "Maintenance, Speed & Security",
    eyebrow: "After launch is where sites die",
    short: "Updates, monitoring, SSL, backups, performance, and a human who answers when something breaks.",
    hero: "Keep the asset fast, patched, and converting — not slowly rotting.",
    outcome: "Uptime you can promise and pages that still feel new a year later.",
    priceFrom: "From ₹4,999 / month",
    timeline: "Ongoing",
    features: [
      "Core updates, dependency patches, and uptime checks",
      "SSL, firewall rules, and malware sweeps",
      "Image, cache, and Core Web Vitals pass-throughs",
      "Content edits and small feature tickets",
      "Priority WhatsApp / phone support windows",
    ],
    benefits: [
      "Avoid the ‘it worked last Diwali’ surprise",
      "Protect rankings that speed regressions quietly kill",
      "Have a named team instead of a freelance ghost",
    ],
    process: ["Health snapshot", "Retainer scope", "Monthly report", "Quarterly optimisation"],
    faqs: [
      {
        q: "We already have a developer. Why you?",
        a: "We specialise in production hygiene: security, speed, SEO drift, and conversion leaks — the work that rarely makes it onto an internal sprint board.",
      },
    ],
  },
  {
    slug: "launch-stack",
    title: "Domain, Hosting, SSL & Email",
    eyebrow: "The unsexy stack that makes you look real",
    short: "Domains, hosting, SSL, business email, analytics, pixels, maps — configured correctly once.",
    hero: "Look established on day one: professional email, padlock, and a host that will not fold on launch day.",
    outcome: "A trustworthy setup your accountant, lawyer, and customers will take seriously.",
    priceFrom: "From ₹7,999 setup",
    timeline: "1–3 days",
    features: [
      "Domain registration and DNS that actually propagate cleanly",
      "Managed hosting with HTTPS and automatic renewals",
      "Google Workspace or Microsoft 365 business mail",
      "Analytics, Search Console, and Meta Pixel placeholders wired safely",
      "Google Maps embeds and WhatsApp click-to-chat",
    ],
    benefits: [
      "No more Gmail addresses on a ₹2 crore brand",
      "HTTPS and email authentication that keep you out of spam",
      "One owner for the stack so blame never ping-pongs",
    ],
    process: ["Access & inventory", "Provision", "Verify mail & SSL", "Handover vault"],
    faqs: [
      {
        q: "Do you lock us to one host?",
        a: "No. We recommend based on traffic and stack, and we document every credential so you can leave if you ever need to.",
      },
    ],
  },
];

export const addOnServices = [
  "Website redesign",
  "Performance optimisation",
  "Security hardening",
  "Payment gateway integration",
  "WhatsApp Business integration",
  "Google Maps & local pack setup",
  "Business email setup",
  "Ongoing technical support",
  "Analytics & conversion tracking",
  "Redesign of outdated templates",
];
