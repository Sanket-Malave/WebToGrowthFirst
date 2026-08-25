"use server";

import { redirect } from "next/navigation";
import { headers } from "next/headers";

type State = { ok: boolean; message: string };

const hits = new Map<string, { count: number; ts: number }>();

function limited(ip: string) {
  const now = Date.now();
  const rec = hits.get(ip);
  if (!rec || now - rec.ts > 10 * 60 * 1000) {
    hits.set(ip, { count: 1, ts: now });
    return false;
  }
  rec.count += 1;
  return rec.count > 8;
}

function emailOk(email: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

export async function submitLead(_prev: State, formData: FormData): Promise<State> {
  const h = await headers();
  const ip = h.get("x-forwarded-for")?.split(",")[0]?.trim() || "local";
  if (limited(ip)) return { ok: false, message: "Too many attempts. Please try again in a few minutes." };

  const honeypot = String(formData.get("website") ?? "");
  if (honeypot) return { ok: true, message: "Thank you. We will be in touch." };

  const name = String(formData.get("name") ?? "").trim();
  const company = String(formData.get("company") ?? "").trim();
  const email = String(formData.get("email") ?? "").trim();
  const phone = String(formData.get("phone") ?? "").trim();
  const description = String(formData.get("description") ?? "").trim();

  if (name.length < 2) return { ok: false, message: "Please enter your name." };
  if (company.length < 2) return { ok: false, message: "Please enter your company name." };
  if (!emailOk(email)) return { ok: false, message: "Please enter a valid email." };
  if (phone.replace(/\D/g, "").length < 10) return { ok: false, message: "Please enter a valid phone number." };
  if (description.length < 20) return { ok: false, message: "Tell us a little more so we can prepare properly." };

  const payload = {
    intent: String(formData.get("intent") ?? "contact"),
    name,
    company,
    email,
    phone,
    businessType: String(formData.get("businessType") ?? ""),
    projectType: String(formData.get("projectType") ?? ""),
    budget: String(formData.get("budget") ?? ""),
    timeline: String(formData.get("timeline") ?? ""),
    contactMethod: String(formData.get("contactMethod") ?? ""),
    slot: String(formData.get("slot") ?? ""),
    description,
    at: new Date().toISOString(),
  };

  console.info("[WebToGrowth lead]", JSON.stringify(payload));
  redirect("/thank-you");
}

export async function subscribeNewsletter(_prev: State, formData: FormData): Promise<State> {
  const honeypot = String(formData.get("company") ?? "");
  if (honeypot) return { ok: true, message: "You are on the list." };
  const email = String(formData.get("email") ?? "").trim();
  if (!emailOk(email)) return { ok: false, message: "Enter a valid email." };
  console.info("[WebToGrowth newsletter]", email);
  return { ok: true, message: "Welcome. First note lands next month — no spam, ever." };
}
