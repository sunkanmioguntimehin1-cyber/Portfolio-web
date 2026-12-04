import Link from "next/link";
import { siteData } from "@/lib/data";
import PageHero from "@/components/v2/PageHero";

const cases: Record<string, { project: string; result: string }> = {
  "Healthcare & Medical": { project: "HealthPlus Platform", result: "Patient engagement up 300% — Sarah Johnson, CTO, HealthPlus Medical" },
  "FinTech & Banking": { project: "FinFlow Banking App", result: "A robust, secure banking app that exceeded expectations — Michael Chen, CEO, FinFlow" },
  "E-commerce & Retail": { project: "ShopSmart E-commerce", result: "Conversion up 45% from AI-powered recommendations — Emily Rodriguez, ShopSmart" },
  "Education & EdTech": { project: "EduLearn LMS", result: "Interactive learning with progress tracking, built on Vue.js and Azure" },
  "Travel & Hospitality": { project: "TravelHub Platform", result: "Flights, hotels, and car rental in one integrated platform" },
  "Startups": { project: "QuickStart MVP", result: "An MVP shipped in record time — and it helped secure funding, says founder David Kim" },
};

export default function IndustriesPage() {
  return (
    <div className="bg-cream">
      <PageHero
        eyebrow="Industries"
        title={<>Problem → build → <span className="text-lime">result.</span></>}
        intro="We don't do generic industry pages. For each sector, here is the problem we solve, what we build, and the result our clients actually saw."
        cta={{ label: "See the work", href: "/work" }}
      />
      <section className="bg-paper py-20 md:py-28">
        <div className="container grid gap-6">
          {siteData.industries.map((ind, i) => {
            const c = cases[ind.name];
            return (
              <article key={ind.id} className="grid gap-6 rounded-2xl border border-pine/10 bg-white p-8 shadow-sm md:grid-cols-[auto_1fr_1fr] md:p-10">
                <span className="outline-num text-7xl leading-none">0{i + 1}</span>
                <div>
                  <div className="flex flex-wrap items-baseline gap-3">
                    <h2 className="font-display text-3xl font-bold">{ind.name}</h2>
                    <span className="rounded-full bg-lime/40 px-3 py-1 font-mono text-[11px] font-semibold uppercase tracking-wider text-pine">
                      {ind.projects}+ projects
                    </span>
                  </div>
                  <p className="mt-3 leading-relaxed text-foreground-secondary">{ind.description}</p>
                  <p className="mt-4 text-sm"><span className="font-bold text-pine">Build: </span>{c?.project}</p>
                </div>
                <div className="rounded-xl bg-pine p-6 text-white">
                  <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-lime">Result</p>
                  <p className="mt-3 leading-relaxed text-white/85">{c?.result}</p>
                  <Link href="/work" className="mt-4 inline-block text-sm font-bold text-lime hover:underline">See the project →</Link>
                </div>
              </article>
            );
          })}
        </div>
      </section>
    </div>
  );
}
