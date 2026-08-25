"use client";

import { useActionState } from "react";
import { submitLead } from "@/app/actions/lead";

const fields = [
  { name: "name", label: "Name", type: "text", required: true },
  { name: "company", label: "Company", type: "text", required: true },
  { name: "email", label: "Email", type: "email", required: true },
  { name: "phone", label: "Phone", type: "tel", required: true },
] as const;

export function LeadForm({ intent = "contact" }: { intent?: "contact" | "quote" | "booking" }) {
  const [state, action, pending] = useActionState(submitLead, { ok: false, message: "" });

  return (
    <form action={action} className="grid gap-4 rounded-3xl border border-line bg-card p-6 shadow-[var(--shadow)]">
      <input type="hidden" name="intent" value={intent} />
      <input name="website" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />
      <div className="grid gap-4 sm:grid-cols-2">
        {fields.map((f) => (
          <label key={f.name} className="grid gap-1 text-sm">
            {f.label}
            <input
              name={f.name}
              type={f.type}
              required={f.required}
              className="rounded-xl border border-line bg-bg px-3 py-2"
            />
          </label>
        ))}
        <label className="grid gap-1 text-sm">
          Business type
          <select name="businessType" required className="rounded-xl border border-line bg-bg px-3 py-2">
            <option value="">Select</option>
            <option>Salon / spa</option>
            <option>Restaurant</option>
            <option>Clinic / hospital</option>
            <option>Real estate</option>
            <option>Hotel</option>
            <option>School</option>
            <option>Retail / e-commerce</option>
            <option>Manufacturing</option>
            <option>Startup / SaaS</option>
            <option>Professional services</option>
            <option>Other</option>
          </select>
        </label>
        <label className="grid gap-1 text-sm">
          Project type
          <select name="projectType" required className="rounded-xl border border-line bg-bg px-3 py-2">
            <option value="">Select</option>
            <option>New website</option>
            <option>Redesign</option>
            <option>E-commerce</option>
            <option>Mobile app</option>
            <option>SaaS / custom software</option>
            <option>CRM / ERP</option>
            <option>SEO retainer</option>
            <option>Not sure yet</option>
          </select>
        </label>
        <label className="grid gap-1 text-sm">
          Budget
          <select name="budget" required className="rounded-xl border border-line bg-bg px-3 py-2">
            <option value="">Select</option>
            <option>Under ₹50,000</option>
            <option>₹50,000 – ₹1,50,000</option>
            <option>₹1,50,000 – ₹4,00,000</option>
            <option>₹4,00,000+</option>
            <option>Need guidance</option>
          </select>
        </label>
        <label className="grid gap-1 text-sm">
          Timeline
          <select name="timeline" required className="rounded-xl border border-line bg-bg px-3 py-2">
            <option value="">Select</option>
            <option>ASAP</option>
            <option>This month</option>
            <option>This quarter</option>
            <option>Exploring</option>
          </select>
        </label>
        <label className="grid gap-1 text-sm sm:col-span-2">
          Preferred contact method
          <select name="contactMethod" required className="rounded-xl border border-line bg-bg px-3 py-2">
            <option>WhatsApp</option>
            <option>Phone</option>
            <option>Email</option>
          </select>
        </label>
        {intent === "booking" && (
          <label className="grid gap-1 text-sm sm:col-span-2">
            Preferred slot
            <input name="slot" type="datetime-local" className="rounded-xl border border-line bg-bg px-3 py-2" />
          </label>
        )}
        <label className="grid gap-1 text-sm sm:col-span-2">
          Description
          <textarea
            name="description"
            required
            minLength={20}
            rows={5}
            placeholder="What should this product do for the business in the next 90 days?"
            className="rounded-xl border border-line bg-bg px-3 py-2"
          />
        </label>
      </div>
      <button
        disabled={pending}
        className="rounded-full bg-primary py-3 text-sm font-semibold text-white disabled:opacity-60"
      >
        {pending ? "Sending…" : intent === "booking" ? "Request consultation" : "Submit enquiry"}
      </button>
      <p className="text-xs text-muted">
        Protected against spam. We never sell your details. By submitting you agree to our{" "}
        <a className="underline" href="/privacy">
          Privacy Policy
        </a>
        .
      </p>
      {state.message && (
        <p className={`text-sm ${state.ok ? "text-success" : "text-error"}`} role="status">
          {state.message}
        </p>
      )}
    </form>
  );
}
