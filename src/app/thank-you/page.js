import Link from "next/link";
import { ArrowRight, Check, Phone } from "@/components/Icons";
import { company } from "@/data/site";

export const metadata = {
  title: "Thank You",
  description: "Your enquiry has reached the ATC Cable Pro sales team.",
  robots: { index: false, follow: false },
  alternates: { canonical: "/thank-you/" },
};

export default function ThankYouPage() {
  return (
    <section className="relative grid min-h-[80vh] place-items-center overflow-hidden bg-white px-4 pt-32 pb-20 text-center">
      <div className="relative max-w-xl">
        <span className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-brand-50 text-brand-500">
          <Check className="h-8 w-8" />
        </span>
        <p className="mt-8 font-mono text-sm tracking-[0.3em] text-brand-500">ENQUIRY RECEIVED</p>
        <h1 className="mt-4 font-display text-4xl font-bold tracking-tight text-ink md:text-6xl">Thank you!</h1>
        <p className="mx-auto mt-5 max-w-md text-lg text-ink/60">
          Your enquiry has reached our sales team. We&apos;ll get back to you with pricing and availability within one working day.
        </p>
        <p className="mt-4 text-sm text-ink/50">
          Need it sooner? Call{" "}
          <a href={company.phoneHref} className="inline-flex items-center gap-1 font-semibold text-brand-500 hover:underline">
            <Phone className="h-3.5 w-3.5" /> {company.phone}
          </a>
        </p>
        <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row">
          <Link href="/" className="btn-primary">Back to home <ArrowRight className="h-4 w-4" /></Link>
          <Link href="/products" className="btn-outline">Browse products</Link>
        </div>
      </div>
    </section>
  );
}
