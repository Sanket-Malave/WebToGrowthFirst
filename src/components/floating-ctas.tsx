"use client";

import { MessageCircle, Phone } from "lucide-react";
import { site, whatsappUrl } from "@/lib/site";

export function FloatingCtas() {
  return (
    <div className="fixed right-4 bottom-4 z-40 flex flex-col gap-3">
      <a
        href={whatsappUrl()}
        className="flex h-12 w-12 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg transition hover:scale-105"
        aria-label="Chat on WhatsApp"
      >
        <MessageCircle size={22} />
      </a>
      <a
        href={site.phoneHref}
        className="flex h-12 w-12 items-center justify-center rounded-full bg-primary text-white shadow-lg transition hover:scale-105"
        aria-label="Call WebToGrowth"
      >
        <Phone size={20} />
      </a>
    </div>
  );
}

export function StickyBanner() {
  return (
    <div className="sticky top-16 z-40 border-b border-line bg-secondary text-white">
      <div className="container-page flex flex-wrap items-center justify-center gap-x-3 gap-y-1 py-2 text-center text-xs sm:text-sm">
        <span className="font-medium">Free 30-minute growth consultation this month.</span>
        <a href="/booking" className="underline decoration-accent underline-offset-4">
          Book a slot
        </a>
      </div>
    </div>
  );
}
