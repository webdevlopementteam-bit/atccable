import { SITE_URL } from "@/lib/seo";

// FAQ accordion plus matching FAQPage JSON-LD, built from the same list so the
// structured data always matches the text visitors can read.
// `path` is the page's path ("/" or "/products/x/"); the schema @id is `${url}#faq`.
export default function FaqSection({ faqs, path = "/", withUrl = false, intro }) {
  const url = `${SITE_URL}${path}`;
  const schema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "@id": `${url}#faq`,
    ...(withUrl && { url }),
    inLanguage: "en-IN",
    mainEntity: faqs.map(({ q, a }) => ({
      "@type": "Question",
      name: q,
      acceptedAnswer: { "@type": "Answer", text: a },
    })),
  };

  return (
    <section id="faq" className="border-t border-line bg-white py-20 md:py-28">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, "\\u003c") }}
      />
      <div className="mx-auto grid w-full max-w-[1400px] grid-cols-1 gap-10 px-4 sm:px-6 lg:grid-cols-[0.8fr_1.4fr] lg:gap-16 lg:px-8">
        <div>
          <p className="eyebrow">FAQs</p>
          <h2 className="mt-4 font-display text-3xl leading-[1.1] font-bold tracking-tight text-balance text-ink md:text-[2.75rem]">
            Frequently asked <span className="text-brand-500">questions.</span>
          </h2>
          {intro && <p className="mt-4 max-w-md text-lg text-ink/60">{intro}</p>}
        </div>

        <div className="divide-y divide-line overflow-hidden rounded-3xl border border-line bg-white">
          {faqs.map(({ q, a }, i) => (
            <details key={q} className="group" open={i === 0}>
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-5 py-5 font-display text-lg font-semibold text-ink transition-colors hover:text-brand-600 md:px-7 [&::-webkit-details-marker]:hidden">
                <h3>{q}</h3>
                <span
                  className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-brand-50 text-xl leading-none text-brand-500 transition-transform duration-300 group-open:rotate-45"
                  aria-hidden
                >
                  +
                </span>
              </summary>
              <p className="px-5 pb-6 text-[16px] leading-relaxed text-ink/65 md:px-7">{a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
