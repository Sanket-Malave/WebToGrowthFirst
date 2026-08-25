export type Project = {
  slug: string;
  title: string;
  client: string;
  industry: string;
  year: string;
  summary: string;
  challenge: string;
  approach: string;
  results: string[];
  tech: string[];
  testimonial: { quote: string; name: string; role: string };
  image: string;
  imageAlt: string;
  beforeAfter?: { before: string; after: string };
  filter: string;
};

export const projects: Project[] = [
  {
    slug: "aura-salon",
    title: "Aura Atelier — bookings that survive weekends",
    client: "Aura Atelier",
    industry: "Salon",
    year: "2025",
    filter: "websites",
    summary: "A photography-led salon site with deposits, stylist pages, and WhatsApp reminders that cut no-shows.",
    challenge: "Aura looked premium in person and accidental online. Weekend slots leaked because booking lived in DMs.",
    approach: "We rebuilt the brand on a calm editorial layout, put deposits on colour and keratin services, and routed every slot to the right stylist.",
    results: ["41% fewer no-shows in 60 days", "3.2× more Google-assisted bookings", "Average ticket up 18% via package pages"],
    tech: ["Next.js", "Node.js", "PostgreSQL", "Razorpay", "WhatsApp API"],
    testimonial: {
      quote: "Guests now arrive having already chosen a package. My front desk stopped living inside Instagram.",
      name: "Meera Kapoor",
      role: "Founder, Aura Atelier",
    },
    image: "https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&w=1600&q=80",
    imageAlt: "Modern salon interior with warm lighting and styling chairs",
    beforeAfter: { before: "Instagram grid as homepage", after: "Bookable brand with deposits" },
  },
  {
    slug: "saffron-table",
    title: "The Saffron Table — menu, mood, reservations",
    client: "The Saffron Table",
    industry: "Restaurant",
    year: "2025",
    filter: "websites",
    summary: "A restaurant site that treats the menu like a product and private dining like a revenue line.",
    challenge: "Their PDF menu bounced mobile users. Private dining sat in a buried email address.",
    approach: "We designed a motion-light menu, course pairing stories, and a reservation flow with occasion tags for the floor team.",
    results: ["Private dining enquiries +64%", "Bounce rate on menu pages −29%", "Direct reservations overtook one OTA"],
    tech: ["Next.js", "Sanity", "Google Maps", "Analytics"],
    testimonial: {
      quote: "The site finally feels like the dining room. Guests mention dishes by name before they sit.",
      name: "Chef Arjun Malik",
      role: "Owner, The Saffron Table",
    },
    image: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=1600&q=80",
    imageAlt: "Plated fine dining dish in a dim restaurant setting",
  },
  {
    slug: "orbit-fitness",
    title: "Orbit Fitness — trials that become memberships",
    client: "Orbit Fitness",
    industry: "Gym",
    year: "2024",
    filter: "apps",
    summary: "Membership site plus a class-booking app with trainer load balancing.",
    challenge: "Walk-in trials were high. Conversion after day three was a coin flip.",
    approach: "A 7-day onboarding sequence, trainer matching, and a member app for class waitlists.",
    results: ["Trial-to-paid +27%", "Class utilisation +19%", "Front-desk call volume −33%"],
    tech: ["Flutter", "Firebase", "Node.js", "Figma"],
    testimonial: {
      quote: "We stopped guessing which trials were serious. The product shows us.",
      name: "Nikhil Rao",
      role: "Director, Orbit Fitness",
    },
    image: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=1600&q=80",
    imageAlt: "People training in a contemporary gym",
  },
  {
    slug: "meridian-clinics",
    title: "Meridian Clinics — doctors, slots, less panic",
    client: "Meridian Clinics",
    industry: "Healthcare",
    year: "2025",
    filter: "systems",
    summary: "Multi-location clinic website with department schema and an appointment layer staff trust.",
    challenge: "Patients called every location. Receptionists double-booked. Google showed outdated hours.",
    approach: "Unified NAP, doctor-level schema, and a rules engine for follow-up vs new patients.",
    results: ["Online appointments 2.4×", "Average hold time −41%", "‘Hours’ related complaints nearly gone"],
    tech: ["Next.js", "Spring Boot", "PostgreSQL", "AWS"],
    testimonial: {
      quote: "For the first time, the website and the front desk agree on reality.",
      name: "Dr. Ananya Iyer",
      role: "Medical Director",
    },
    image: "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&w=1600&q=80",
    imageAlt: "Bright modern clinic corridor",
  },
  {
    slug: "haven-residences",
    title: "Haven Residences — inventory that sales can defend",
    client: "Haven Residences",
    industry: "Real Estate",
    year: "2024",
    filter: "websites",
    summary: "Project microsite with unit filters, brochure gates, and CRM-ready UTM capture.",
    challenge: "Channel partners circulated stale price lists. Site leads vanished into a shared Excel.",
    approach: "Live inventory states, gated high-intent downloads, and round-robin assignment with SLA timers.",
    results: ["Qualified site visits +38%", "Stale inventory complaints ended", "Sales SLA adherence 92%"],
    tech: ["Next.js", "MongoDB", "AWS", "Meta Pixel"],
    testimonial: {
      quote: "I can finally ask a partner which tower they mean — and the site already knows.",
      name: "Rohit Bansal",
      role: "VP Sales, Haven",
    },
    image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1600&q=80",
    imageAlt: "Contemporary high-rise residential tower",
  },
  {
    slug: "palm-key-hotel",
    title: "Palm Key — direct bookings with spine",
    client: "Palm Key Hotel",
    industry: "Hospitality",
    year: "2025",
    filter: "ecommerce",
    summary: "A hotel site that sells rooms, spa, and celebrations without looking like an OTA clone.",
    challenge: "Brand site converted at 0.7%. Photography was strong; the booking path was hostile.",
    approach: "Story-led room pages, transparent fee design, and a booking UI that remembers dates across pages.",
    results: ["Direct booking share +11 pts", "Spa add-on attach +22%", "Mobile conversion +54%"],
    tech: ["Next.js", "Node.js", "Stripe", "Docker"],
    testimonial: {
      quote: "We still use OTAs. We just stopped handing them the entire relationship.",
      name: "Isabelle D’Souza",
      role: "GM, Palm Key",
    },
    image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=1600&q=80",
    imageAlt: "Luxury hotel pool at dusk",
  },
  {
    slug: "northline-school",
    title: "Northline School — admissions without the scrum",
    client: "Northline School",
    industry: "Education",
    year: "2024",
    filter: "systems",
    summary: "Admissions portal, parent updates, and a public site that feels as considered as the campus.",
    challenge: "Paper forms, lost documents, and a site that did not match the fee they charge.",
    approach: "Staged applications, document checklists, and a parent-facing status page.",
    results: ["Complete applications +47%", "Admin hours saved ~18/week in season", "Tour bookings filled 11 days earlier"],
    tech: ["React", "Java", "MySQL", "AWS"],
    testimonial: {
      quote: "Parents comment on the site before they comment on the playground. That used to embarrass us.",
      name: "Priya Menon",
      role: "Principal, Northline",
    },
    image: "https://images.unsplash.com/photo-1580582932707-520aed937b7b?auto=format&fit=crop&w=1600&q=80",
    imageAlt: "School building with students walking outside",
  },
  {
    slug: "kiln-commerce",
    title: "Kiln Home — a store that survives sale day",
    client: "Kiln Home",
    industry: "E-commerce",
    year: "2025",
    filter: "ecommerce",
    summary: "Custom storefront with search that understands fabric names and a checkout that respects Indian payments.",
    challenge: "A theme store crawled under campaign traffic. Returns policy was a mystery until after pay.",
    approach: "Edge caching, honest shipping timelines, and UPI-first checkout with order tracking.",
    results: ["Checkout completion +31%", "Sale-day p95 load under 1.8s", "Return-related tickets −24%"],
    tech: ["Next.js", "Shopify", "Cloudflare", "Razorpay"],
    testimonial: {
      quote: "We finally ran a campaign without watching the site like a cricket match.",
      name: "Aisha Qureshi",
      role: "Founder, Kiln Home",
    },
    image: "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=1600&q=80",
    imageAlt: "Styled living room with modern furniture",
  },
];

export const filters = [
  { id: "all", label: "All work" },
  { id: "websites", label: "Websites" },
  { id: "apps", label: "Apps" },
  { id: "systems", label: "Systems" },
  { id: "ecommerce", label: "Commerce" },
];
