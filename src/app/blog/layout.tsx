import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Blog — SEO & Conversion Notes",
  description: "Practical articles on Indian business websites, SEO, WhatsApp conversion, and productised digital work.",
  alternates: { canonical: "/blog" },
};

export default function BlogLayout({ children }: { children: React.ReactNode }) {
  return children;
}
