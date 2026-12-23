import Link from "next/link";
import { SpecTable } from "@/components/ui";
import { ArrowRight, Check } from "@/components/Icons";
import { company } from "@/data/site";

// Long-form SEO content for /products/pvc-insulated-building-wires/.

function H2({ children }) {
  return <h2 className="mt-16 font-display text-2xl font-semibold tracking-tight text-ink first:mt-0 md:text-3xl">{children}</h2>;
}

function P({ children }) {
  return <p className="mt-5 text-[17px] leading-relaxed text-ink/70">{children}</p>;
}

function Bullets({ items }) {
  return (
    <ul className="mt-6 space-y-3">
      {items.map((item, i) => {
        const [label, text] = Array.isArray(item) ? item : [null, item];
        return (
          <li key={i} className="flex gap-3 text-[16px] leading-relaxed text-ink/75">
            <span className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full bg-brand-50 text-brand-500">
              <Check className="h-3.5 w-3.5" />
            </span>
            <span>
              {label && <strong className="font-semibold text-ink">{label}: </strong>}
              {text}
            </span>
          </li>
        );
      })}
    </ul>
  );
}

const SPECS = [
  ["Conductor", "Multistrand copper, Class 2 to IS 8130"],
  ["Insulation", "PVC compound to IS 5831"],
  ["Standard", "IS 694"],
  ["Voltage grade", "1100 V"],
  ["Colours", "Red, black, blue, yellow and green"],
  ["FR coil lengths", "45 m, 90 m and 180 m, depending on size"],
];

const SIZES = [
  ["1.0", "14/0.3", "0.7", "11", "12", "18.10"],
  ["1.5", "22/0.3", "0.7", "13", "16", "12.10"],
  ["2.5", "36/0.3", "0.8", "18", "22", "7.41"],
  ["4.0", "56/0.3", "0.8", "24", "29", "4.95"],
  ["6.0", "84/0.3", "0.8", "31", "37", "3.30"],
];

const linkCls = "font-medium text-brand-600 underline-offset-2 hover:underline";

export default function BuildingWireContent() {
  return (
    <section className="bg-white py-20 md:py-28">
      <div className="container-x grid grid-cols-1 gap-14 lg:grid-cols-[1.6fr_1fr]">
        <article className="min-w-0">
          <H2>What Is Multistrand Copper Building Wire?</H2>
          <P>
            Multistrand copper building wire has several thin copper strands twisted together under one layer of insulation. A
            solid wire has one thick conductor instead.
          </P>
          <P>
            The strands make the wire easier to bend and pull through conduit pipes, especially around corners. They also lower
            the chance of the conductor breaking when it is bent during installation.
          </P>
          <P>
            Our building wire is single-core, which means each wire has one insulated conductor. Electricians run separate wires
            for phase, neutral and earth.
          </P>

          <H2>Quick Specifications</H2>
          <div className="mt-6">
            <SpecTable columns={["Feature", "Details"]} rows={SPECS} caption="Multistrand copper building wire specifications" />
          </div>

          <H2>Wire Sizes and Current Rating</H2>
          <div className="mt-6">
            <SpecTable
              columns={[
                "Size (sq mm)",
                "Strands (no./mm)",
                "Insulation (mm)",
                "Current in conduit (A)",
                "Current, clipped to surface (A)",
                "Max resistance at 20°C (ohm/km)",
              ]}
              rows={SIZES}
              caption="Wire sizes and current ratings"
            />
          </div>
          <P>
            Current ratings are for two single-core cables in a single-phase circuit. Heat, grouping and long wire runs can
            reduce the safe current. Other sizes are listed in our{" "}
            <Link href="/catalogue" className={linkCls}>price list</Link>.
          </P>

          <H2>Which Wire Size Do You Need?</H2>
          <P>
            The right size depends on the load, the length of the wire run and how it is installed. These sizes are commonly
            used in Indian homes:
          </P>
          <Bullets
            items={[
              ["1.0 sq mm", "Lights"],
              ["1.5 sq mm", "Lights and fans"],
              ["2.5 sq mm", "Regular power sockets"],
              ["4.0 sq mm", "Air conditioners and geysers"],
              ["6.0 sq mm", "Heavy loads and some main lines"],
            ]}
          />
          <P>
            Use this as a starting point only. A wire that is too small can overheat, so ask a qualified electrician to confirm
            the size before you order.
          </P>

          <H2>Why the ISI Mark Matters</H2>
          <P>
            In India, PVC insulated building wire must carry the ISI mark before it can be sold. The mark shows that the wire is
            made under a licence from the Bureau of Indian Standards (BIS). The standard for this wire is IS 694.
          </P>
          <P>Before you buy, check these four things:</P>
          <Bullets
            items={[
              "The ISI mark and IS 694 on the wire or pack",
              "The BIS licence number, which starts with \u201cCM/L\u201d",
              "The brand name, voltage and size printed along the wire",
              "The licence status in the BIS Care app",
            ]}
          />
          <P>
            On our wire, look for <strong className="font-semibold text-ink">&ldquo;ATC Cables 1100 V&rdquo;</strong> and the
            size printed on every metre.
          </P>

          <H2>FR, FRLS and HRFR Options</H2>
          <Bullets
            items={[
              ["FR (Flame Retardant)", "Helps slow the spread of fire along the wire. It is a common choice for homes and shops."],
              [
                "FRLS (Flame Retardant Low Smoke)",
                "Also slows the spread of fire, and gives off less smoke when it burns. It suits offices, high-rise buildings and crowded places.",
              ],
              ["HRFR (Heat Resistant Flame Retardant)", "Made for areas where the wire faces higher temperatures."],
            ]}
          />
          <P>
            Not sure which one to pick?{" "}
            <Link href="/contact?product=PVC%20Insulated%20Building%20Wires" className={linkCls}>Tell us about your project</Link>{" "}
            and our team will help you choose.
          </P>

          <H2>How We Test Our Wire</H2>
          <P>
            Quality checks start with the copper and continue until the wire is ready. We check the conductor&apos;s size,
            surface and resistance. During insulation, we check the thickness and finish.
          </P>
          <P>
            Every metre then passes through a high-voltage spark tester, which helps find weak spots in the insulation. We also
            carry out conductor resistance and high-voltage tests before dispatch.
          </P>

          <H2>Where Can You Use It?</H2>
          <Bullets
            items={[
              "Houses, flats and builder floors",
              "Offices, shops and showrooms",
              "Schools, hotels and other commercial buildings",
              "Conduit and trunking work",
              "Distribution board connections",
            ]}
          />
          <P>Red, yellow and blue wires are commonly used for phase, black for neutral and green for earthing.</P>

          <H2>Why Choose ATC Cable Pro?</H2>
          <P>If you are looking for a copper building wire manufacturer in Delhi, here is what ATC Cable Pro offers:</P>
          <Bullets
            items={[
              ["Experience since 1991", "We have more than 35 years of experience in making electrical wires and cables."],
              ["Our own factories", "We have three manufacturing units in the Narela and Bawana industrial areas of Delhi."],
              ["In-house testing", "Our laboratory tests raw materials and finished cables, and can carry out 17 types of tests."],
              [
                "Government supply experience",
                "We have supplied 28 government departments, PSUs and institutions in India and Bhutan, including NTPC, NHPC, ONGC and Military Engineer Services.",
              ],
              ["Easy to verify", "The brand, voltage and size are printed on every metre of our wire."],
              [
                "Direct support",
                "Our team handles dealer enquiries, project quotations and bulk orders, and usually replies within one working day.",
              ],
            ]}
          />
          <P>
            Our head office is at 396, Sainik Vihar, Pitampura, Delhi 110034. Read more about our{" "}
            <Link href="/about" className={linkCls}>company</Link> and{" "}
            <Link href="/quality" className={linkCls}>testing process</Link>.
          </P>

          <div className="mt-16 rounded-3xl border border-brand-100 bg-brand-50 p-6 md:p-8">
            <p className="eyebrow">Price &amp; bulk quote</p>
            <p className="mt-4 text-[17px] leading-relaxed text-ink/75">
              The price depends on the wire size, insulation type, quantity and current copper rates. Share your sizes, number
              of coils and delivery location to get a quote.
            </p>
            <p className="mt-4 text-[17px] leading-relaxed text-ink/75">
              Call{" "}
              <a href={company.phoneHref} className={linkCls}>{company.phone}</a> or WhatsApp{" "}
              <a href={company.whatsappHref} target="_blank" rel="noopener noreferrer" className={linkCls}>{company.mobile}</a>{" "}
              for the latest price.
            </p>
          </div>
        </article>

        <aside className="space-y-6 lg:sticky lg:top-32 lg:self-start">
          <div className="card p-7">
            <p className="eyebrow">Get a bulk quote</p>
            <p className="mt-4 text-sm leading-relaxed text-ink/65">
              Dealer enquiries, project quotations and bulk orders. We usually reply within one working day.
            </p>
            <div className="mt-6 flex flex-col gap-3">
              <Link href="/contact?product=PVC%20Insulated%20Building%20Wires" className="btn-primary justify-center">
                Request a quote <ArrowRight className="h-4 w-4" />
              </Link>
              <a href={company.phoneHref} className="btn-outline justify-center">Call {company.phone}</a>
              <a href={company.whatsappHref} target="_blank" rel="noopener noreferrer" className="btn-outline justify-center">
                WhatsApp {company.mobile}
              </a>
            </div>
          </div>
          <div className="rounded-3xl border border-brand-100 bg-brand-50 p-7">
            <p className="eyebrow">At a glance</p>
            <dl className="mt-5 divide-y divide-brand-100">
              {SPECS.slice(0, 4).map(([k, v]) => (
                <div key={k} className="flex justify-between gap-4 py-3 text-sm">
                  <dt className="text-ink/55">{k}</dt>
                  <dd className="text-right font-medium text-ink">{v}</dd>
                </div>
              ))}
            </dl>
            <Link href="/catalogue" className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-brand-600 hover:underline">
              Download price list <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </aside>
      </div>
    </section>
  );
}
