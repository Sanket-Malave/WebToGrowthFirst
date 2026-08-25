export const site = {
  name: "WebToGrowth",
  legalName: "WebToGrowth Digital Private Limited",
  tagline: "Websites and software that pay for themselves.",
  description:
    "WebToGrowth designs and builds conversion-focused websites, mobile apps, SaaS products, and custom software for Indian businesses that want more enquiries, bookings, and revenue.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://webtogrowth.com",
  email: process.env.NEXT_PUBLIC_EMAIL ?? "hello@webtogrowth.com",
  phone: process.env.NEXT_PUBLIC_PHONE ?? "+91 98180 44521",
  phoneHref: process.env.NEXT_PUBLIC_PHONE_HREF ?? "tel:+919818044521",
  whatsapp: process.env.NEXT_PUBLIC_WHATSAPP ?? "919818044521",
  address: "Indiranagar, Bengaluru, Karnataka 560038",
  hours: "Mon–Sat, 10:00 AM – 7:00 PM IST",
  rating: "4.9",
  reviewCount: "86",
  twitter: "@webtogrowth",
  instagram: "https://instagram.com/webtogrowth",
  linkedin: "https://linkedin.com/company/webtogrowth",
  youtube: "https://youtube.com/@webtogrowth",
};

export function whatsappUrl(message?: string) {
  const text =
    message ??
    "Hi WebToGrowth, I want a website that generates enquiries. Please share a plan and timeline.";
  return `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}`;
}

export const nav = [
  { href: "/", label: "Home" },
  { href: "/services", label: "Services" },
  { href: "/portfolio", label: "Portfolio" },
  { href: "/industries", label: "Industries" },
  { href: "/pricing", label: "Pricing" },
  { href: "/process", label: "Process" },
  { href: "/testimonials", label: "Testimonials" },
  { href: "/blog", label: "Blog" },
  { href: "/faq", label: "FAQ" },
  { href: "/about", label: "About Us" },
  { href: "/contact", label: "Contact" },
] as const;

export const footerServices = [
  { href: "/services/website-development", label: "Website Development" },
  { href: "/services/app-development", label: "App Development" },
  { href: "/services/ui-ux-design", label: "UI/UX Design" },
  { href: "/services/seo", label: "SEO" },
  { href: "/services/ecommerce", label: "E-commerce" },
  { href: "/services/saas-applications", label: "SaaS Applications" },
];
