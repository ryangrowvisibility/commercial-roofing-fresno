import Script from "next/script";

const PHONE = "(916) 602-1000";
const PHONE_HREF = "tel:+19166021000";
const PHONE_ALT = "(559) 216-1111";
const ADDRESS = "4672 W Jennifer Ave Ste 102, Fresno, CA 93722";
const MAPS = "https://www.google.com/maps/search/?api=1&query=Commercial%20Roofing&query_place_id=ChIJa13z19JplIARrbuVwwCUAkQ";

const services = [
  { code: "S-01", t: "Flat roof repair",        d: "Patch and repair on built-up, single-ply, and modified bitumen flat-roof systems.",  spec: "TPO · EPDM · BUR" },
  { code: "S-02", t: "Flat roof replacement",   d: "Full tear-off and re-roof on commercial and industrial buildings, by spec.",         spec: "Mfg-warranty roofs" },
  { code: "S-03", t: "Roof inspection",         d: "Property-management and pre-purchase inspections with documented condition reports.", spec: "PDF report" },
  { code: "S-04", t: "Roof certification",      d: "Lender / buyer / insurance certifications on flat and low-slope roofs.",              spec: "Inspectors-of-record" },
  { code: "S-05", t: "Restoration",             d: "Extend the life of a tired roof: prep, sealing, and restoration coatings.",           spec: "5–10 yr extension" },
  { code: "S-06", t: "Roof coating",            d: "Reflective elastomeric coatings — heat reduction and waterproofing on a single pass.","spec": "Cool-roof rated" },
];

const ld = {
  "@context": "https://schema.org",
  "@type": "RoofingContractor",
  "name": "Commercial Roofing",
  "alternateName": "Flat Roof Pros",
  "telephone": "+19166021000",
  "address": { "@type": "PostalAddress", "streetAddress": "4672 W Jennifer Ave Ste 102", "addressLocality": "Fresno", "addressRegion": "CA", "postalCode": "93722", "addressCountry": "US" },
  "areaServed": "Fresno, California",
  "description": "Commercial-only flat-roof and industrial roofing contractor based in Fresno. Repair, replacement, inspection, certification, restoration, coating.",
  "aggregateRating": { "@type": "AggregateRating", "ratingValue": "4.5", "reviewCount": "15" }
};

export default function Home() {
  return (
    <>
      <Script id="ld" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />

      {/* hazard top bar */}
      <div className="hazard-stripe h-3" aria-hidden="true" />

      <header className="border-b border-steel bg-tar">
        <div className="mx-auto max-w-7xl px-6 py-4 flex items-center justify-between font-[family-name:var(--font-mono)] text-[11px] uppercase tracking-[0.22em]">
          <div className="flex items-center gap-3 text-concrete">
            <span className="font-[family-name:var(--font-display)] text-paper text-base tracking-tight">CR/</span>
            <span className="text-concrete/60">Fresno · Flat-Roof Pros</span>
          </div>
          <div className="hidden md:flex items-center gap-6 text-concrete/60">
            <a href="#scope" className="hover:text-paper">Scope</a>
            <a href="#dispatch" className="hover:text-paper">Dispatch</a>
            <a href="#record" className="hover:text-paper">Record</a>
            <a href="#contact" className="hover:text-paper">Contact</a>
          </div>
          <a href={PHONE_HREF} className="text-paper hover:text-signal">{PHONE}</a>
        </div>
      </header>

      {/* HERO — bold mega type */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 grid-bg opacity-50" aria-hidden="true" />
        <div className="relative mx-auto max-w-7xl px-6 pt-20 md:pt-28 pb-24 md:pb-32">
          <div className="grid md:grid-cols-12 gap-x-10 gap-y-12 items-end">
            <div className="md:col-span-9">
              <p className="font-[family-name:var(--font-mono)] text-[11px] uppercase tracking-[0.28em] text-concrete/60 mb-8">
                CR-FRES-001 · Commercial · Industrial · Flat-roof only
              </p>
              <h1 className="font-[family-name:var(--font-display)] text-paper leading-[0.85] tracking-[-0.025em] uppercase"
                  style={{ fontSize: "clamp(3.25rem, 13vw, 11rem)" }}>
                Flat<br/>
                roofs.<br/>
                <span className="text-signal">Done<br/>right.</span>
              </h1>
              <p className="mt-10 max-w-xl text-lg md:text-xl text-concrete/80 leading-relaxed">
                Fresno&rsquo;s specialist for commercial and industrial flat-roof
                work. Repair, replacement, inspection, certification, restoration
                and coating — sized for property managers, REITs and facility
                teams, not residential one-offs.
              </p>

              <div className="mt-10 flex flex-wrap gap-4">
                <a href={PHONE_HREF}
                   className="inline-flex items-center gap-3 bg-signal text-tar px-7 py-4 font-[family-name:var(--font-display)] text-base uppercase tracking-[0.06em] hover:bg-paper transition-colors active:scale-[0.97]">
                  Dispatch · {PHONE}
                </a>
                <a href="#scope"
                   className="inline-flex items-center gap-3 border border-concrete/30 px-7 py-4 font-[family-name:var(--font-display)] text-base uppercase tracking-[0.06em] text-concrete hover:border-paper hover:text-paper transition-colors">
                  Scope sheet
                </a>
              </div>
            </div>

            {/* dispatch card */}
            <aside className="md:col-span-3 bg-asphalt border border-steel font-[family-name:var(--font-mono)]">
              <div className="px-5 py-3 border-b border-steel flex items-center justify-between">
                <span className="text-[10px] uppercase tracking-[0.22em] text-concrete/60">Dispatch</span>
                <div className="flex items-center gap-2">
                  <span className="h-2 w-2 rounded-full bg-signal pulse-dot" />
                  <span className="text-[10px] uppercase tracking-[0.22em] text-signal">Live</span>
                </div>
              </div>
              <dl className="divide-y divide-steel text-[12px]">
                {[
                  ["Status",   "Active"],
                  ["Service",  "Flat-roof / commercial"],
                  ["Area",     "Fresno + Central Valley"],
                  ["Rating",   "4.5★ · 15 reviews"],
                  ["Office",   "(916) 602-1000"],
                  ["Field",    PHONE_ALT],
                ].map(([k, v]) => (
                  <div key={k} className="flex items-center justify-between px-5 py-3">
                    <dt className="text-concrete/50 uppercase tracking-[0.18em] text-[10px]">{k}</dt>
                    <dd className="text-paper">{v}</dd>
                  </div>
                ))}
              </dl>
            </aside>
          </div>

          {/* stat band */}
          <div className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-y-10 border-t border-steel pt-10">
            {[
              { k: "Roof systems", v: "TPO · EPDM · BUR" },
              { k: "Reviews",      v: "4.5★ · 15" },
              { k: "Focus",        v: "Commercial only" },
              { k: "Area",         v: "Fresno · CV" },
            ].map((s) => (
              <div key={s.k}>
                <p className="font-[family-name:var(--font-mono)] text-[10px] uppercase tracking-[0.24em] text-concrete/50">{s.k}</p>
                <p className="font-[family-name:var(--font-display)] uppercase tracking-tight text-2xl md:text-3xl text-paper mt-3">{s.v}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SCOPE / services */}
      <section id="scope" className="bg-asphalt border-y border-steel">
        <div className="mx-auto max-w-7xl px-6 py-24 md:py-32">
          <div className="grid md:grid-cols-12 gap-x-10 gap-y-12">
            <div className="md:col-span-4">
              <p className="font-[family-name:var(--font-mono)] text-[11px] uppercase tracking-[0.24em] text-concrete/60">Scope</p>
              <h2 className="mt-5 font-[family-name:var(--font-display)] uppercase tracking-tight text-paper leading-[0.95]"
                  style={{ fontSize: "clamp(2.25rem, 5.6vw, 4.5rem)" }}>
                Six services.<br/>
                <span className="text-signal">No pitched roofs.</span>
              </h2>
              <p className="mt-7 text-concrete/70 max-w-sm">
                We do flat-roof and commercial-only work — that&rsquo;s the
                whole shop. If you need shingles, we&rsquo;ll point you at a
                neighbor who&rsquo;s good at them.
              </p>
            </div>
            <div className="md:col-span-8 grid sm:grid-cols-2 gap-px bg-steel border border-steel">
              {services.map((s) => (
                <article key={s.code} className="bg-tar p-7">
                  <div className="flex items-center justify-between font-[family-name:var(--font-mono)] text-[10px] uppercase tracking-[0.22em] text-concrete/60">
                    <span>{s.code}</span>
                    <span className="text-signal">{s.spec}</span>
                  </div>
                  <h3 className="mt-4 font-[family-name:var(--font-display)] uppercase tracking-tight text-2xl text-paper">{s.t}</h3>
                  <p className="mt-3 text-sm text-concrete/75 leading-relaxed">{s.d}</p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* RECORD / story */}
      <section id="record" className="mx-auto max-w-7xl px-6 py-24 md:py-32">
        <div className="grid md:grid-cols-12 gap-x-10 gap-y-12 items-end">
          <div className="md:col-span-7">
            <p className="font-[family-name:var(--font-mono)] text-[11px] uppercase tracking-[0.24em] text-concrete/60">Record</p>
            <h2 className="mt-5 font-[family-name:var(--font-display)] uppercase tracking-tight text-paper leading-[0.92]"
                style={{ fontSize: "clamp(2.25rem, 6vw, 5rem)" }}>
              4.5 stars.<br/>
              <span className="text-signal">15 reviews.</span><br/>
              Zero residential.
            </h2>
            <p className="mt-8 text-concrete/75 text-lg max-w-xl leading-relaxed">
              Operating in Fresno as Flat Roof Pros, Commercial Roofing focuses
              exclusively on flat-roof and commercial/industrial roofing — the
              kind of work where a single misapplied seam costs the building a
              shutdown. Reviews on the American Roofing Registry put us at 4.5
              stars across fifteen jobs.
            </p>
          </div>
          <aside className="md:col-span-5 border border-steel bg-asphalt">
            <div className="border-b border-steel px-5 py-3 flex items-center justify-between font-[family-name:var(--font-mono)] text-[10px] uppercase tracking-[0.22em] text-concrete/60">
              <span>Spec sheet</span><span>CR/FR-1</span>
            </div>
            <div className="px-5 py-6 grid grid-cols-2 gap-y-6">
              {[
                ["Office",  "(916) 602-1000"],
                ["Field",   PHONE_ALT],
                ["Address", ADDRESS],
                ["Hours",   "Business hours · 24/7 dispatch"],
              ].map(([k, v]) => (
                <div key={k} className="col-span-2">
                  <p className="font-[family-name:var(--font-mono)] text-[10px] uppercase tracking-[0.22em] text-concrete/50">{k}</p>
                  <p className="mt-1 font-[family-name:var(--font-mono)] text-paper text-sm">{v}</p>
                </div>
              ))}
            </div>
          </aside>
        </div>
      </section>

      {/* DISPATCH / contact */}
      <section id="dispatch" className="bg-paper text-tar">
        <div className="mx-auto max-w-7xl px-6 py-24 md:py-32 grid md:grid-cols-12 gap-x-10 gap-y-12 items-end">
          <div className="md:col-span-8">
            <p className="font-[family-name:var(--font-mono)] text-[11px] uppercase tracking-[0.24em] text-tar/60">Dispatch</p>
            <h2 className="mt-5 font-[family-name:var(--font-display)] uppercase tracking-tight leading-[0.9] text-tar"
                style={{ fontSize: "clamp(2.5rem, 8vw, 7rem)" }}>
              Got a leak?<br/>
              <span className="text-hazard">Got fifteen?</span>
            </h2>
            <p className="mt-8 text-tar/70 text-lg max-w-xl leading-relaxed">
              Property managers, facility leads and building owners — describe
              the building, the system and the issue. We dispatch from Jennifer
              Ave to anywhere in Fresno and the Central Valley.
            </p>
            <div className="mt-10 flex flex-wrap gap-4">
              <a href={PHONE_HREF}
                 className="inline-flex items-center gap-3 bg-tar text-paper px-7 py-4 font-[family-name:var(--font-display)] uppercase tracking-[0.06em] text-base hover:bg-hazard transition-colors active:scale-[0.97]">
                Call dispatch · {PHONE}
              </a>
              <a href={MAPS} target="_blank" rel="noopener"
                 className="inline-flex items-center gap-3 border border-tar/40 px-7 py-4 font-[family-name:var(--font-display)] uppercase tracking-[0.06em] text-base hover:border-tar hover:bg-concrete transition-colors">
                Office on map
              </a>
            </div>
          </div>
          <aside className="md:col-span-4">
            <div className="hazard-stripe h-3 mb-6" />
            <p className="font-[family-name:var(--font-mono)] text-[11px] uppercase tracking-[0.22em] text-tar/60">Office</p>
            <p className="mt-2 font-[family-name:var(--font-display)] uppercase tracking-tight text-tar text-2xl leading-tight">{ADDRESS}</p>
            <p className="mt-6 font-[family-name:var(--font-mono)] text-[11px] uppercase tracking-[0.22em] text-tar/60">Lines</p>
            <p className="mt-2 font-[family-name:var(--font-display)] text-tar text-xl">Office · {PHONE}</p>
            <p className="font-[family-name:var(--font-display)] text-tar text-xl">Field · {PHONE_ALT}</p>
          </aside>
        </div>
      </section>

      <footer id="contact" className="bg-tar border-t border-steel">
        <div className="mx-auto max-w-7xl px-6 py-10 flex flex-wrap items-center justify-between font-[family-name:var(--font-mono)] text-[10px] uppercase tracking-[0.22em] text-concrete/60 gap-4">
          <p>Commercial Roofing · Fresno · Flat-roof &amp; commercial only</p>
          <a href={PHONE_HREF} className="hover:text-paper">{PHONE}</a>
        </div>
      </footer>
    </>
  );
}
