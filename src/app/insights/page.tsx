import Link from "next/link";
import { insights } from "@/lib/data";
import PageHero from "@/components/v2/PageHero";

export default function InsightsPage() {
  return (
    <div className="bg-cream">
      <PageHero
        eyebrow="Insights / News"
        title={<>Notes from <span className="text-lime">the build.</span></>}
        intro="Case notes and guides drawn from our real projects — what worked, what it took, and what we'd do again. No hype, no invented headlines."
        cta={{ label: "Start your project", href: "/contact" }}
      />
      <section className="bg-paper py-20 md:py-28">
        <div className="container grid gap-6 md:grid-cols-2">
          {insights.map((article, i) => (
            <article key={article.slug} className="flex flex-col rounded-2xl border border-pine/10 bg-white p-8 shadow-sm">
              <div className="flex items-start justify-between gap-4">
                <span className="outline-num text-6xl leading-none">0{i + 1}</span>
                <span className="rounded-full bg-lime/40 px-3 py-1 font-mono text-[11px] font-semibold uppercase tracking-wider text-pine">
                  {article.kind}
                </span>
              </div>
              <h2 className="mt-6 font-display text-2xl font-bold leading-tight">{article.title}</h2>
              <p className="mt-3 flex-1 leading-relaxed text-foreground-secondary">{article.summary}</p>
              <p className="mt-6 border-t border-pine/10 pt-4 text-sm">
                <span className="font-bold text-pine">Project: </span>{article.project}
              </p>
            </article>
          ))}
        </div>
        <div className="container mt-14">
          <p className="max-w-2xl text-foreground-secondary">
            Want the full story behind one of these projects? <Link href="/contact" className="font-bold text-pine underline decoration-lime decoration-4 underline-offset-4">Talk to the team</Link> — we&apos;ll walk you through it.
          </p>
        </div>
      </section>
    </div>
  );
}
