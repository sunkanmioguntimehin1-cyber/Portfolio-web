import Link from "next/link";
import { siteData } from "@/lib/data";
import ProofBar from "@/components/v2/ProofBar";
import Faq from "@/components/v2/Faq";

const featured = [
  {
    name: "HealthPlus Platform",
    category: "Healthcare",
    result: "+300%",
    resultLabel: "patient engagement",
    quote: siteData.testimonials[0].content,
    who: "Sarah Johnson, CTO — HealthPlus Medical",
  },
  {
    name: "ShopSmart E-commerce",
    category: "E-commerce",
    result: "+45%",
    resultLabel: "conversion rate",
    quote: siteData.testimonials[2].content,
    who: "Emily Rodriguez, Product Manager — ShopSmart",
  },
  {
    name: "FinFlow Banking App",
    category: "FinTech",
    result: "Secure",
    resultLabel: "banking, shipped",
    quote: siteData.testimonials[1].content,
    who: "Michael Chen, CEO — FinFlow",
  },
];

const marqueeItems = [
  ...siteData.services.map((s) => s.title),
  ...siteData.services.map((s) => s.title),
];

export default function Home() {
  return (
    <div className="bg-cream">
      {/* Hero — dark pine */}
      <section className="bg-pine text-white">
        <div className="container pb-20 pt-20 md:pb-28 md:pt-28">
          <p className="font-mono text-xs font-semibold uppercase tracking-[0.25em] text-lime">
            SuperSoft — Software, shipped
          </p>
          <h1 className="mt-6 max-w-4xl text-6xl font-extrabold leading-[0.98] md:text-8xl">
            Products shipped, <span className="text-lime">not promised.</span>
          </h1>
          <p className="mt-7 max-w-2xl text-lg leading-relaxed text-white/70 md:text-xl">
            {siteData.hero.subtitle} We pair AI-native engineering with
            enterprise delivery discipline — so you get outcomes, not just software.
          </p>
          <div className="mt-10 flex flex-wrap gap-3">
            <Link href="/contact" className="rounded-full bg-lime px-7 py-3.5 text-base font-bold text-pine transition hover:-translate-y-0.5">
              Start Your Project →
            </Link>
            <Link href="/work" className="rounded-full border border-white/25 px-7 py-3.5 text-base font-bold text-white transition hover:bg-white/10">
              See the work
            </Link>
          </div>
          <div className="mt-16">
            <ProofBar dark />
          </div>
        </div>
        {/* Lime marquee */}
        <div className="overflow-hidden border-t border-white/10 bg-lime py-3">
          <div className="marquee-track">
            {marqueeItems.map((item, i) => (
              <span key={i} className="mx-6 whitespace-nowrap font-display text-sm font-bold uppercase tracking-[0.15em] text-pine">
                {item} ✦
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* The shift — old way vs SuperSoft way */}
      <section className="bg-paper py-20 md:py-28">
        <div className="container">
          <p className="font-mono text-xs font-semibold uppercase tracking-[0.25em] text-coral">01 — The shift</p>
          <h2 className="mt-4 max-w-3xl text-4xl font-extrabold md:text-6xl">
            Most partners still sell capacity. We ship outcomes.
          </h2>
          <div className="mt-12 grid gap-6 md:grid-cols-2">
            <div className="rounded-2xl border border-pine/10 bg-white p-8">
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-foreground-muted">The old way</p>
              <ul className="mt-5 space-y-3 text-foreground-secondary">
                <li>— Long proposals, slow starts, endless meetings</li>
                <li>— Software delivered, then left to drift</li>
                <li>— AI bolted on at the end, if at all</li>
              </ul>
            </div>
            <div className="rounded-2xl bg-pine p-8 text-white">
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-lime">The SuperSoft way</p>
              <ul className="mt-5 space-y-3 text-white/80">
                <li>— Discovery, design, build, ship &amp; support — in the open</li>
                <li>— AI at the core of every build, not an add-on</li>
                <li>— Measured results: engagement, conversion, funding</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Proof-first case stories */}
      <section className="bg-cream py-20 md:py-28">
        <div className="container">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <p className="font-mono text-xs font-semibold uppercase tracking-[0.25em] text-coral">02 — Proof first</p>
              <h2 className="mt-4 text-4xl font-extrabold md:text-6xl">Trusted with the work that matters most.</h2>
            </div>
            <Link href="/work" className="font-bold text-pine underline decoration-lime decoration-4 underline-offset-4">
              All work →
            </Link>
          </div>
          <div className="mt-12 grid gap-6 lg:grid-cols-3">
            {featured.map((c) => (
              <article key={c.name} className="flex flex-col rounded-2xl border border-pine/10 bg-white p-8 shadow-sm">
                <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-coral">{c.category}</span>
                <div className="mt-5 font-display text-6xl font-extrabold text-pine">{c.result}</div>
                <p className="font-mono text-xs uppercase tracking-[0.15em] text-foreground-muted">{c.resultLabel}</p>
                <h3 className="mt-6 font-display text-2xl font-bold">{c.name}</h3>
                <p className="mt-3 flex-1 text-[15px] leading-relaxed text-foreground-secondary">“{c.quote}”</p>
                <p className="mt-6 border-t border-pine/10 pt-4 text-sm font-bold">{c.who}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Services preview — lead three */}
      <section className="bg-pine py-20 text-white md:py-28">
        <div className="container">
          <p className="font-mono text-xs font-semibold uppercase tracking-[0.25em] text-lime">03 — What we do</p>
          <h2 className="mt-4 max-w-2xl text-4xl font-extrabold md:text-6xl">Three ways in. One way out: shipped.</h2>
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {siteData.services.slice(0, 3).map((s, i) => (
              <article key={s.id} className="rounded-2xl border border-white/10 bg-pine-surface p-8">
                <span className="outline-num outline-num-light text-6xl leading-none">0{i + 1}</span>
                <h3 className="mt-6 font-display text-2xl font-bold">{s.title}</h3>
                <p className="mt-3 leading-relaxed text-white/70">{s.description}</p>
                <p className="mt-5 font-mono text-xs text-lime">{s.technologies.join(" · ")}</p>
              </article>
            ))}
          </div>
          <Link href="/services" className="mt-10 inline-block rounded-full bg-lime px-7 py-3.5 font-bold text-pine">
            All six services →
          </Link>
        </div>
      </section>

      {/* Industries preview */}
      <section className="bg-paper py-20 md:py-28">
        <div className="container">
          <p className="font-mono text-xs font-semibold uppercase tracking-[0.25em] text-coral">04 — Who we help</p>
          <h2 className="mt-4 text-4xl font-extrabold md:text-6xl">Built for your industry, not just any industry.</h2>
          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {siteData.industries.map((ind) => (
              <Link key={ind.id} href="/industries" className="group rounded-2xl border border-pine/10 bg-white p-6 transition hover:-translate-y-1 hover:border-pine">
                <div className="flex items-baseline justify-between">
                  <span className="font-display text-4xl font-extrabold text-pine">{ind.projects}+</span>
                  <span className="font-mono text-xs uppercase tracking-wider text-foreground-muted">projects</span>
                </div>
                <h3 className="mt-4 font-display text-xl font-bold group-hover:text-coral">{ind.name}</h3>
                <p className="mt-2 text-sm leading-relaxed text-foreground-secondary">{ind.description}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <Faq />

      {/* Closing CTA */}
      <section className="bg-coral py-20 text-white md:py-24">
        <div className="container flex flex-wrap items-center justify-between gap-8">
          <h2 className="max-w-2xl text-4xl font-extrabold md:text-6xl">Have a product to ship?</h2>
          <Link href="/contact" className="rounded-full bg-pine px-8 py-4 text-base font-bold text-lime transition hover:-translate-y-0.5">
            Start Your Project →
          </Link>
        </div>
      </section>
    </div>
  );
}
