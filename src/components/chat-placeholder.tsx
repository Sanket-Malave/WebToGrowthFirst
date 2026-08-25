"use client";

import { MessageSquare } from "lucide-react";
import { useState } from "react";
import { whatsappUrl } from "@/lib/site";

export function ChatPlaceholder() {
  const [open, setOpen] = useState(false);

  return (
    <div className="fixed bottom-4 left-4 z-40">
      {open && (
        <div className="mb-3 w-[min(20rem,calc(100vw-2rem))] rounded-2xl border border-line bg-card p-4 shadow-[var(--shadow)]">
          <p className="text-sm font-semibold">Live chat</p>
          <p className="mt-1 text-sm text-muted">
            Strategists typically reply in under two minutes on weekdays. Start on WhatsApp now — the thread stays with
            the same human who will scope your project.
          </p>
          <a href={whatsappUrl()} className="mt-3 inline-flex text-sm font-semibold text-primary">
            Continue on WhatsApp →
          </a>
        </div>
      )}
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className="flex items-center gap-2 rounded-full bg-secondary px-4 py-3 text-sm font-semibold text-white shadow-lg"
        aria-expanded={open}
      >
        <MessageSquare size={16} />
        Chat
      </button>
    </div>
  );
}
