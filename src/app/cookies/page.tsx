import type { Metadata } from "next";
import { Legal } from "@/components/legal";

export const metadata: Metadata = {
  title: "Cookie Policy",
  description: "Cookies used on the WebToGrowth website.",
  alternates: { canonical: "/cookies" },
};

export default function CookiesPage() {
  return (
    <Legal title="Cookie Policy" updated="25 August 2026">
      <p>
        Essential cookies remember consent, theme, and security tokens. They are required to run the site. Optional analytics
        and advertising cookies (Google Analytics, Meta Pixel) load only after you choose Accept and only if IDs are configured.
      </p>
      <p>
        You can switch to Essential only at any time by clearing site data and revisiting. Browsers also allow blocking cookies
        globally; some features (theme persistence) may then reset.
      </p>
    </Legal>
  );
}
