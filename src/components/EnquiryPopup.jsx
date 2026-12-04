"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { ArrowRight, Check, Close } from "./Icons";
import { POPUP_SEEN_KEY, markPopupSeen, sendEnquiry } from "@/lib/web3forms";

const DELAY_MS = 5000;

const field =
  "w-full rounded-xl border border-line bg-white px-4 py-3 text-[15px] outline-none transition placeholder:text-ink/35 hover:border-ink/20 focus:border-brand-500 focus:ring-4 focus:ring-brand-100";

function alreadySeen() {
  try {
    return sessionStorage.getItem(POPUP_SEEN_KEY) === "1";
  } catch {
    return false;
  }
}

// Opens 5 seconds after the site is opened, on whichever page the visitor lands.
// It shows once per browser tab: sessionStorage keeps the flag through reloads and
// page changes, and clears it only when the tab is closed.
export default function EnquiryPopup() {
  const pathname = usePathname();
  const pathRef = useRef(pathname);
  const dialogRef = useRef(null);
  const [open, setOpen] = useState(false);
  const [status, setStatus] = useState("idle"); // idle | sending | sent
  const [error, setError] = useState("");

  useEffect(() => {
    pathRef.current = pathname;
  }, [pathname]);

  // The layout keeps this component mounted across page changes, so the timer starts once per visit.
  useEffect(() => {
    if (alreadySeen()) return;
    const timer = setTimeout(() => {
      if (alreadySeen() || pathRef.current.startsWith("/thank-you")) return;
      markPopupSeen();
      setOpen(true);
    }, DELAY_MS);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (open && !dialog.open) dialog.showModal();
    if (!open && dialog.open) dialog.close();
    document.documentElement.style.overflow = open ? "hidden" : "";
    return () => {
      document.documentElement.style.overflow = "";
    };
  }, [open]);

  async function onSubmit(e) {
    e.preventDefault();
    if (status === "sending") return;
    const data = Object.fromEntries(new FormData(e.currentTarget));
    setStatus("sending");
    setError("");
    const result = await sendEnquiry({
      subject: `Website popup enquiry from ${data.name}`,
      form: `Popup (${pathRef.current})`,
      name: data.name,
      phone: data.phone,
      email: data.email || "-",
      message: data.message,
      ...(data.botcheck ? { botcheck: true } : {}),
    });
    if (result.ok) {
      setStatus("sent");
    } else {
      setError(result.message);
      setStatus("idle");
    }
  }

  return (
    <dialog
      ref={dialogRef}
      onClose={() => setOpen(false)}
      onClick={(e) => e.target === e.currentTarget && setOpen(false)}
      aria-labelledby="enquiry-popup-title"
      className="m-auto max-h-[calc(100dvh-2rem)] w-[calc(100%-2rem)] max-w-md overflow-y-auto rounded-3xl bg-white p-0 text-ink shadow-[0_40px_90px_-30px_rgba(10,18,34,0.6)] backdrop:bg-navy-950/60 backdrop:backdrop-blur-sm"
    >
      <div className="relative p-6 sm:p-8">
        <button
          type="button"
          onClick={() => setOpen(false)}
          aria-label="Close"
          className="absolute top-4 right-4 grid h-9 w-9 place-items-center rounded-full text-ink/50 transition-colors hover:bg-surface hover:text-ink"
        >
          <Close className="h-5 w-5" />
        </button>

        {status === "sent" ? (
          <div className="py-6 text-center">
            <span className="mx-auto grid h-14 w-14 place-items-center rounded-full bg-brand-50 text-brand-500">
              <Check className="h-7 w-7" />
            </span>
            <h2 id="enquiry-popup-title" className="mt-6 font-display text-2xl font-semibold tracking-tight">
              Thank you!
            </h2>
            <p className="mt-3 text-ink/60">Your enquiry has reached our sales team. We&apos;ll call you back within one working day.</p>
            <button type="button" onClick={() => setOpen(false)} className="btn-blue mt-8 !px-8">
              Continue browsing
            </button>
          </div>
        ) : (
          <>
            <p className="eyebrow">Get a quote</p>
            <h2 id="enquiry-popup-title" className="mt-3 pr-8 font-display text-2xl font-semibold tracking-tight">
              Need wires, cables or lighting?
            </h2>
            <p className="mt-2 text-sm text-ink/55">Share your requirement and our sales team will call you with pricing.</p>

            <form onSubmit={onSubmit} className="mt-6 grid grid-cols-1 gap-3.5">
              <input type="checkbox" name="botcheck" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden />
              <input name="name" required autoComplete="name" aria-label="Full name" placeholder="Full name *" className={field} />
              <input name="phone" type="tel" required autoComplete="tel" pattern="[0-9+\-\s]{8,}" aria-label="Phone" placeholder="Phone *" className={field} />
              <input name="email" type="email" autoComplete="email" aria-label="Email" placeholder="Email (optional)" className={field} />
              <textarea name="message" required rows={3} aria-label="Your requirement" placeholder="Your requirement, e.g. 1.5 mm² house wire, 50 coils *" className={`${field} resize-y`} />

              {error && (
                <p role="alert" className="rounded-xl bg-red-50 px-4 py-3 text-sm text-red-700">
                  {error}
                </p>
              )}

              <button type="submit" disabled={status === "sending"} className="btn-blue mt-1 !py-3.5 !text-base disabled:cursor-wait disabled:opacity-70">
                {status === "sending" ? "Sending…" : <>Send enquiry <ArrowRight className="h-4 w-4" /></>}
              </button>
            </form>
          </>
        )}
      </div>
    </dialog>
  );
}
