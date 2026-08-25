"use client";

import { useActionState } from "react";
import { subscribeNewsletter } from "@/app/actions/lead";

export function NewsletterForm() {
  const [state, action, pending] = useActionState(subscribeNewsletter, { ok: false, message: "" });

  return (
    <form action={action} className="mt-6 max-w-sm">
      <label htmlFor="news-email" className="text-sm font-medium">
        Growth notes, once a month
      </label>
      <div className="mt-2 flex gap-2">
        <input
          id="news-email"
          name="email"
          type="email"
          required
          placeholder="you@company.com"
          className="w-full rounded-full border border-line bg-bg px-4 py-2 text-sm"
        />
        <input name="company" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />
        <button
          disabled={pending}
          className="rounded-full bg-secondary px-4 py-2 text-sm font-semibold text-white disabled:opacity-60"
        >
          Join
        </button>
      </div>
      {state.message && (
        <p className={`mt-2 text-xs ${state.ok ? "text-success" : "text-error"}`} role="status">
          {state.message}
        </p>
      )}
    </form>
  );
}
