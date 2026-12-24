import Image from "next/image";
import Link from "next/link";
import FaqSection from "@/components/FaqSection";
import { ArrowRight, Download, Phone } from "@/components/Icons";
import { Bullets, H2, P, linkCls } from "@/components/Prose";
import { CtaBand, SpecTable } from "@/components/ui";
import { houseWiringFaqs } from "@/data/faqs";
import { company } from "@/data/site";
import { pageMeta } from "@/lib/seo";

const PATH = "/copper-wire-for-house-wiring/";
const PRICE_LIST = "/downloads/atc-price-list-2026.pdf";
const BUILDING_WIRES = "/products/pvc-insulated-building-wires/";
const QUOTE = "/contact/?product=Copper%20Wire%20for%20House%20Wiring";

export const metadata = pageMeta({
  title: { absolute: "Copper Wire for House Wiring | ATC Cable Pro" },
  description:
    "Choose the best copper wire for house wiring with ATC Cable Pro, Delhi. Compare wire sizes, FR and FRLS types, coil lengths and prices. Get a free quote.",
  path: PATH,
  keywords: ["Copper Wire for House Wiring"],
});

const SIZE_CHART = [
  ["Lights, fans and 6 A sockets", "1.5 sq mm"],
  ["16 A power sockets", "2.5 sq mm"],
  ["Air conditioner", "4 sq mm"],
  ["Geyser", "4 sq mm"],
  ["Heavy loads and sub-main lines", "6 sq mm or bigger"],
];

const SIZE_NOTE =
  "These are common sizes, not fixed rules. Long wire runs, high heat and many wires in one pipe may need a bigger size.";

const WIRE_TYPES = [
  ["FR", "Helps slow the spread of fire", "Independent houses"],
  ["FRLS", "Slows fire and gives off less smoke", "Flats and closed spaces"],
  ["HRFR", "Slows fire and handles more heat", "Hot areas and heavy-use lines"],
];

const PRICES = [
  ["1 sq mm", "₹2,265", "₹4,397"],
  ["1.5 sq mm", "₹3,511", "₹6,818"],
  ["2.5 sq mm", "₹5,709", "₹11,086"],
  ["4 sq mm", "₹8,856", "₹17,197"],
  ["6 sq mm", "₹13,227", "₹25,684"],
];

export default function CopperWireForHouseWiringPage() {
  return (
    <>
      {/* HERO */}
      <section className="relative border-b border-line bg-white pt-32 pb-14 md:pt-44 md:pb-16">
        <div className="container-x relative">
          <nav aria-label="Breadcrumb" className="mb-8 flex flex-wrap items-center gap-2 font-mono text-[11px] tracking-wider text-ink/40 uppercase">
            <Link href="/" className="hover:text-ink">Home</Link><span>/</span>
            <span className="text-ink/70">Copper Wire for House Wiring</span>
          </nav>
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-[1.1fr_1fr]">
            <div>
              <p className="eyebrow animate-fade-up">Buying guide</p>
              <h1 className="animate-fade-up mt-5 font-display text-3xl leading-[1.05] font-semibold tracking-tight text-balance text-ink md:text-5xl [animation-delay:80ms]">
                Copper Wire for House Wiring
              </h1>
              <div className="animate-fade-up mt-7 rounded-2xl border border-brand-100 bg-brand-50 p-5 md:p-6 [animation-delay:160ms]">
                <p className="text-[16px] leading-relaxed text-ink/75">
                  <strong className="font-semibold text-ink">Quick answer:</strong> Copper wire for house wiring is the insulated
                  copper wire that carries electricity to the lights, fans, sockets and appliances in your home. ATC Cable Pro, an
                  Indian wire and cable manufacturer since 1991, makes it in FR, FRLS and HRFR types. Most homes use 1.5 sq mm wire
                  for lights and fans, 2.5 sq mm for power sockets, and 4 sq mm for ACs and geysers.
                </p>
              </div>
              <div className="animate-fade-up mt-8 flex flex-col gap-3 sm:flex-row [animation-delay:240ms]">
                <Link href={QUOTE} className="btn-primary">
                  Request a Quote <ArrowRight className="h-4 w-4" />
                </Link>
                <a href={PRICE_LIST} target="_blank" rel="noopener" className="btn-outline">
                  <Download className="h-4 w-4" /> Price list 2026
                </a>
              </div>
            </div>
            <div className="relative mx-auto aspect-[1250/712] w-full max-w-2xl overflow-hidden rounded-[2rem] border border-line bg-white shadow-[0_40px_80px_-40px_rgba(11,107,203,0.35)]">
              <Image
                src="/images/guides/copper-wire-for-house-wiring.webp"
                alt="Coils of red, blue and yellow copper wire for house wiring"
                fill
                priority
                sizes="(min-width: 1024px) 640px, 90vw"
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* CONTENT */}
      <section className="bg-white py-20 md:py-28">
        <div className="container-x grid grid-cols-1 gap-14 lg:grid-cols-[1.6fr_1fr]">
          <article className="min-w-0">
            <p className="text-[17px] leading-relaxed text-ink/70">
              House wiring stays hidden inside the walls for years, so changing it later is costly and messy. Choosing the right
              wire at the start helps keep your family safe and your appliances working well.
            </p>
            <P>
              In this guide, ATC Cable Pro explains in simple words which wire size to use, which type suits your home and how
              much wire to buy. Use it to plan your purchase, and ask a qualified electrician to confirm the final sizes.
            </P>

            <H2>What Is Copper Wire for House Wiring?</H2>
            <P>
              It is a single-core wire with a copper conductor inside and a coloured PVC covering outside. The copper carries the
              electricity. The covering protects you from electric shock and keeps the conductors from touching each other.
            </P>
            <P>
              Most house wires are multistrand, which means many thin copper strands are twisted together. This makes the wire
              flexible and easy to pull through the pipes inside a wall.
            </P>
            <P>
              House wire is sold by size in sq mm, which is the area of the copper inside the wire. A bigger number means more
              copper, so the wire can safely carry more current.
            </P>

            <H2>Why Choose ATC Cable Pro?</H2>
            <P>
              ATC stands for Accurate Transmission Cable. We make copper wire for house wiring, along with flexible cables, power
              cables and submersible cables. We also offer LED lighting under the ATCOM brand. Here is why customers choose us:
            </P>
            <Bullets
              items={[
                ["Making cables since 1991", "More than 35 years of experience in electrical wires and cables."],
                ["Our own factories", "Three manufacturing units in Delhi, in the Narela and Bawana industrial areas."],
                ["Tested in our own lab", "We check raw materials and finished cables in-house."],
                ["Every metre checked", "Each metre passes through a high-voltage spark tester to help find weak spots."],
                ["Trusted for big projects", "We have supplied government departments and institutions, including NTPC, NHPC and ONGC."],
                ["Help when you need it", "Our team usually replies to quote requests within one working day."],
              ]}
            />

            {/* On desktop the sticky sidebar shows the size chart, so this section is mobile-only. */}
            <div className="mt-16 lg:hidden">
              <H2>Copper Wire Size Chart for Home</H2>
              <div className="mt-6">
                <SpecTable columns={["Use", "Common copper wire size"]} rows={SIZE_CHART} caption="Copper wire size chart for home" />
              </div>
              <P>{SIZE_NOTE}</P>
            </div>

            <H2>How to Choose the Right Wire Size</H2>
            <P>Follow these five steps to pick the right copper wire for house wiring:</P>
            <Bullets
              numbered
              items={[
                ["Step 1", "Find the load. Check the watts on the appliance label."],
                [
                  "Step 2",
                  "Work out the current. Divide the watts by 230, which is the normal home voltage in India. For example, a 2,000 watt geyser uses about 8.7 amps.",
                ],
                [
                  "Step 3",
                  "Pick a wire with extra capacity. The wire should carry more current than the appliance needs. This keeps it from running hot.",
                ],
                [
                  "Step 4",
                  "Match the MCB. The MCB is the safety switch in your distribution board. Its rating should never be higher than the safe current of the wire.",
                ],
                ["Step 5", "Get it checked. Ask your electrician to confirm the final size, wire length and MCB rating."],
              ]}
            />

            <H2>Room-by-Room Wiring Guide</H2>
            <Bullets
              items={[
                ["Bedroom", "1.5 sq mm for lights and fans, 2.5 sq mm for power sockets, and a separate 4 sq mm line for the AC."],
                ["Living room", "1.5 sq mm for lights, fans and the TV point, with 2.5 sq mm for power sockets."],
                [
                  "Kitchen",
                  "2.5 sq mm for the fridge, mixer and microwave sockets. Give heavy appliances such as an induction cooktop or oven their own line.",
                ],
                ["Bathroom", "1.5 sq mm for the light and exhaust fan, and a separate 4 sq mm line for the geyser."],
                ["Main line", "The size depends on the total load of the house, so your electrician should calculate it."],
              ]}
            />
            <P>
              These are common sizes, not fixed rules. Every home has a different load and wire length, so ask a qualified
              electrician to confirm the size for each room.
            </P>

            <H2>Why Is Copper Used for House Wiring?</H2>
            <P>
              Copper carries electricity better than aluminium, so a thinner wire can do the same job. It is also strong, easy to
              bend and makes firm joints at switches and sockets.
            </P>
            <P>
              Aluminium wire costs less, but it needs a bigger size, and its joints can become loose over time. That is why
              copper is the usual choice for wiring inside homes.
            </P>

            <H2>FR, FRLS or HRFR: Which Type Is Best?</H2>
            <div className="mt-6">
              <SpecTable columns={["Type", "What it does", "Best for"]} rows={WIRE_TYPES} caption="FR, FRLS and HRFR wire types" />
            </div>
            <P>
              No wire is fully fireproof. The right size, a correct MCB and good installation matter just as much.
            </P>

            <H2>How Much Wire Do You Need?</H2>
            <P>Each circuit normally needs three wires: phase, neutral and earth. Use this simple method:</P>
            <Bullets
              numbered
              items={[
                "Measure the full route from the distribution board to the last point.",
                "Add about 10% extra for joints and bends.",
                "Buy that length for each colour.",
              ]}
            />
            <P>
              <strong className="font-semibold text-ink">Example:</strong> For a 40-metre route, you need about 44 metres each of
              phase, neutral and earth wire. ATC Cable Pro lists FR building wire in 45, 90 and 180-metre coils, depending on the
              size.
            </P>

            <H2 id="price-list">House Wire Price List 2026</H2>
            <P>These are the ATC Cable Pro list prices for FR copper house wire, effective from 29 September 2026:</P>
            <div className="mt-6">
              <SpecTable columns={["Wire size", "45 m coil", "90 m coil"]} rows={PRICES} caption="ATC Cable Pro FR copper house wire list prices 2026" />
            </div>
            <P>
              Prices do not include GST and can change without notice. FRLS and HRFR wires cost more than FR wire. These are list
              prices, so contact us for the current selling price for your quantity and location.
            </P>
            <P>
              See all sizes and types in the{" "}
              <a href={PRICE_LIST} target="_blank" rel="noopener" className={linkCls}>ATC Cable Pro price list 2026</a>, browse
              more lists on our <Link href="/catalogue/" className={linkCls}>Catalogue page</Link>, or{" "}
              <Link href={QUOTE} className={linkCls}>request a bulk quote</Link>.
            </P>

            <H2>Common Mistakes to Avoid</H2>
            <P>Watch out for these mistakes when you buy or install copper wire for house wiring:</P>
            <Bullets
              items={[
                "Using one wire size for the whole house",
                "Running the AC and geyser on the same line",
                "Fitting a bigger MCB to stop it from tripping",
                "Skipping the earth wire",
                "Buying loose wire with no brand, size or ISI mark",
              ]}
            />

            <div className="mt-16 rounded-3xl border border-brand-100 bg-brand-50 p-6 md:p-8">
              <h2 className="font-display text-2xl font-semibold tracking-tight text-ink md:text-3xl">
                Start Your House Wiring with the Right Copper Wire
              </h2>
              <p className="mt-4 text-[17px] leading-relaxed text-ink/75">
                Good wiring is done once and trusted for years. Tell us the sizes, type and quantity you need, and the ATC Cable
                Pro team will help you with a quote.
              </p>
              <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                <Link href={QUOTE} className="btn-primary justify-center">
                  Request a Quote <ArrowRight className="h-4 w-4" />
                </Link>
                <a href={company.whatsappHref} target="_blank" rel="noopener noreferrer" className="btn-outline justify-center">
                  WhatsApp Us
                </a>
                <Link href={BUILDING_WIRES} className="btn-outline justify-center">
                  View Building Wires
                </Link>
              </div>
              <p className="mt-5 text-[16px] text-ink/70">
                Prefer to talk? Call <a href={company.phoneHref} className={linkCls}>{company.phone}</a>.
              </p>
            </div>
          </article>

          <aside className="space-y-6 lg:sticky lg:top-32 lg:self-start">
            <div className="card p-7">
              <p className="eyebrow">Copper wire size chart</p>
              <dl className="mt-5 divide-y divide-line">
                {SIZE_CHART.map(([use, size]) => (
                  <div key={use} className="flex justify-between gap-4 py-3 text-sm">
                    <dt className="text-ink/60">{use}</dt>
                    <dd className="shrink-0 text-right font-semibold text-ink">{size}</dd>
                  </div>
                ))}
              </dl>
              <p className="mt-4 text-xs leading-relaxed text-ink/55">{SIZE_NOTE}</p>
            </div>
            <div className="rounded-3xl border border-brand-100 bg-brand-50 p-7">
              <p className="eyebrow">Get a quote</p>
              <div className="mt-5 flex flex-col gap-3">
                <Link href={QUOTE} className="btn-primary justify-center">
                  Request a Quote <ArrowRight className="h-4 w-4" />
                </Link>
                <a href={company.phoneHref} className="btn-outline justify-center">
                  <Phone className="h-4 w-4" /> {company.phone}
                </a>
                <a href={PRICE_LIST} target="_blank" rel="noopener" className="btn-outline justify-center">
                  <Download className="h-4 w-4" /> Price list 2026
                </a>
              </div>
            </div>
          </aside>
        </div>
      </section>

      <FaqSection faqs={houseWiringFaqs} path={PATH} withUrl />

      <CtaBand />
    </>
  );
}
