"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

export function CookieConsent() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (!localStorage.getItem("wtg-cookies")) setVisible(true);
  }, []);

  if (!visible) return null;

  return (
    <div
      role="dialog"
      aria-label="Cookie consent"
      className="fixed bottom-4 left-4 z-50 max-w-md rounded-2xl border border-line bg-card p-4 shadow-[var(--shadow)]"
    >
      <p className="text-sm text-muted">
        We use essential cookies to run the site and optional analytics to improve it. Read the{" "}
        <Link href="/cookies" className="text-primary underline">
          Cookie Policy
        </Link>
        .
      </p>
      <div className="mt-3 flex gap-2">
        <button
          className="rounded-full bg-primary px-4 py-2 text-sm font-semibold text-white"
          onClick={() => {
            localStorage.setItem("wtg-cookies", "accepted");
            setVisible(false);
          }}
        >
          Accept
        </button>
        <button
          className="rounded-full px-4 py-2 text-sm ring-1 ring-fg/15"
          onClick={() => {
            localStorage.setItem("wtg-cookies", "essential");
            setVisible(false);
          }}
        >
          Essential only
        </button>
      </div>
    </div>
  );
}
