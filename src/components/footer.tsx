import Link from "next/link";
import { Logo } from "@/components/logo";
import { NewsletterForm } from "@/components/forms/newsletter-form";
import { footerServices, site } from "@/lib/site";

const company = [
  { href: "/about", label: "About Us" },
  { href: "/team", label: "Team" },
  { href: "/careers", label: "Careers" },
  { href: "/blog", label: "Blog" },
  { href: "/process", label: "Process" },
  { href: "/contact", label: "Contact" },
];

const legal = [
  { href: "/privacy", label: "Privacy Policy" },
  { href: "/terms", label: "Terms & Conditions" },
  { href: "/refund", label: "Refund Policy" },
  { href: "/cancellation", label: "Cancellation Policy" },
  { href: "/cookies", label: "Cookie Policy" },
];

export function Footer() {
  return (
    <footer className="mt-auto border-t border-line bg-bg-muted">
      <div className="container-page grid gap-10 py-16 md:grid-cols-2 lg:grid-cols-5">
        <div className="lg:col-span-2">
          <Logo />
          <p className="mt-4 max-w-sm text-sm leading-6 text-muted">
            WebToGrowth builds websites, apps, and software that turn attention into
            enquiries, bookings, and revenue for ambitious Indian businesses.
          </p>
          <p className="mt-4 text-sm text-muted">
            {site.address}
            <br />
            {site.hours}
          </p>
          <NewsletterForm />
        </div>
        <div>
          <p className="text-sm font-semibold">Services</p>
          <ul className="mt-4 space-y-2 text-sm text-muted">
            {footerServices.map((item) => (
              <li key={item.href}>
                <Link className="hover:text-primary" href={item.href}>
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <p className="text-sm font-semibold">Company</p>
          <ul className="mt-4 space-y-2 text-sm text-muted">
            {company.map((item) => (
              <li key={item.href}>
                <Link className="hover:text-primary" href={item.href}>
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <p className="text-sm font-semibold">Legal & social</p>
          <ul className="mt-4 space-y-2 text-sm text-muted">
            {legal.map((item) => (
              <li key={item.href}>
                <Link className="hover:text-primary" href={item.href}>
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
          <div className="mt-4 flex gap-3 text-sm">
            <a className="hover:text-primary" href={site.linkedin}>
              LinkedIn
            </a>
            <a className="hover:text-primary" href={site.instagram}>
              Instagram
            </a>
            <a className="hover:text-primary" href={site.youtube}>
              YouTube
            </a>
          </div>
        </div>
      </div>
      <div className="container-page flex flex-col gap-2 border-t border-line py-6 text-xs text-muted sm:flex-row sm:justify-between">
        <p>© {new Date().getFullYear()} {site.legalName}. All rights reserved.</p>
        <p>Crafted in Bengaluru · Serving India and beyond</p>
      </div>
    </footer>
  );
}
