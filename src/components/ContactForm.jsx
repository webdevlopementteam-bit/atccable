"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { useState } from "react";
import { ArrowRight, Check } from "./Icons";
import { markPopupSeen, sendEnquiry } from "@/lib/web3forms";

const field =
  "w-full rounded-xl border border-line bg-white px-4 py-3.5 text-[15px] outline-none transition placeholder:text-ink/35 hover:border-ink/20 focus:border-brand-500 focus:ring-4 focus:ring-brand-100";

const TYPES = ["Dealer enquiry", "Project quotation", "Bulk supply", "Technical query"];

function Field({ label, required, className = "", children }) {
  return (
    <label className={`grid grid-cols-1 gap-2 ${className}`}>
      <span className="text-sm font-medium text-ink/80">
        {label} {required && <span className="text-brand-500">*</span>}
      </span>
      {children}
    </label>
  );
}

// Sent through Web3Forms; on success the visitor lands on /thank-you.
export default function ContactForm() {
  const router = useRouter();
  const params = useSearchParams();
  const product = params.get("product") ?? "";
  const [type, setType] = useState(product ? "Project quotation" : TYPES[0]);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState("");

  async function onSubmit(e) {
    e.preventDefault();
    if (sending) return;
    const data = Object.fromEntries(new FormData(e.currentTarget));
    setSending(true);
    setError("");
    const result = await sendEnquiry({
      subject: `${type}${data.product ? ` — ${data.product}` : ""} from ${data.name}`,
      form: "Contact page",
      enquiry_type: type,
      name: data.name,
      company: data.company || "-",
      email: data.email,
      phone: data.phone,
      product: data.product || "-",
      message: data.message,
      ...(data.botcheck ? { botcheck: true } : {}),
    });
    if (result.ok) {
      markPopupSeen();
      router.push("/thank-you/");
      return;
    }
    setError(result.message);
    setSending(false);
  }

  return (
    <form onSubmit={onSubmit} className="grid grid-cols-1 gap-5 sm:grid-cols-2">
      {/* Spam trap: hidden from people, bots tick it. */}
      <input type="checkbox" name="botcheck" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden />
      <fieldset className="sm:col-span-2">
        <legend className="text-sm font-medium text-ink/80">I&apos;m interested in</legend>
        <div className="mt-3 flex flex-wrap gap-2">
          {TYPES.map((t) => (
            <button
              key={t}
              type="button"
              onClick={() => setType(t)}
              aria-pressed={type === t}
              className={`rounded-full border px-4 py-2 text-sm font-medium transition-all ${
                type === t ? "border-brand-500 bg-brand-500 text-white shadow-[0_8px_20px_-10px_rgba(11,107,203,0.8)]" : "border-line bg-white text-ink/70 hover:border-brand-200 hover:text-ink"
              }`}
            >
              {t}
            </button>
          ))}
        </div>
      </fieldset>

      <Field label="Full name" required>
        <input name="name" required autoComplete="name" className={field} placeholder="Your full name" />
      </Field>
      <Field label="Company">
        <input name="company" autoComplete="organization" className={field} placeholder="Firm / organisation" />
      </Field>
      <Field label="Email" required>
        <input name="email" type="email" required autoComplete="email" className={field} placeholder="you@company.com" />
      </Field>
      <Field label="Phone" required>
        <input name="phone" type="tel" required autoComplete="tel" pattern="[0-9+\-\s]{8,}" className={field} placeholder="+91" />
      </Field>
      <Field label="Product of interest" className="sm:col-span-2">
        <input name="product" defaultValue={product} className={field} placeholder="e.g. 1.5 mm² FRLS house wire, 90 m × 50 coils" />
      </Field>
      <Field label="Your requirement" required className="sm:col-span-2">
        <textarea name="message" required rows={5} className={`${field} resize-y`} placeholder="Sizes, cores, quantity, delivery location…" />
      </Field>

      {error && (
        <p role="alert" className="rounded-xl bg-red-50 px-4 py-3 text-sm text-red-700 sm:col-span-2">
          {error}
        </p>
      )}

      <div className="flex flex-col gap-4 border-t border-line pt-6 sm:col-span-2 sm:flex-row sm:items-center sm:justify-between">
        <p className="flex items-center gap-2 text-xs text-ink/50">
          <Check className="h-4 w-4 text-brand-500" /> Our sales team replies within one working day.
        </p>
        <button type="submit" disabled={sending} className="btn-blue !px-8 !py-4 !text-base disabled:cursor-wait disabled:opacity-70">
          {sending ? "Sending…" : <>Send enquiry <ArrowRight className="h-4 w-4" /></>}
        </button>
      </div>
    </form>
  );
}
