import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Portfolio — Case Studies",
  description: "WebToGrowth case studies across salons, clinics, real estate, hotels, schools, and commerce.",
  alternates: { canonical: "/portfolio" },
};

export default function PortfolioLayout({ children }: { children: React.ReactNode }) {
  return children;
}
