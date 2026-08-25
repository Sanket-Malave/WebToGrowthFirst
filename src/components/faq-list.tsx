"use client";

import { useState } from "react";

export function FaqList({ items }: { items: { q: string; a: string }[] }) {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <div className="divide-y divide-line rounded-3xl border border-line bg-card">
      {items.map((item, i) => {
        const isOpen = open === i;
        return (
          <div key={item.q}>
            <button
              type="button"
              className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left text-base font-semibold"
              aria-expanded={isOpen}
              onClick={() => setOpen(isOpen ? null : i)}
            >
              {item.q}
              <span aria-hidden className="text-primary">
                {isOpen ? "–" : "+"}
              </span>
            </button>
            {isOpen && <p className="px-5 pb-5 text-sm leading-6 text-muted">{item.a}</p>}
          </div>
        );
      })}
    </div>
  );
}
