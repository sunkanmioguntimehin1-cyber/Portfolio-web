import Link from "next/link";
import { siteData } from "@/lib/data";
import PageHero from "@/components/v2/PageHero";

export default function ServicesPage() {
  return (
    <div className="bg-cream">
      <PageHero
        eyebrow="Services"
        title={<>Six services. <span className="text-lime">One outcome: shipped.</span></>}
        intro="Every service below is a way to get a real product into users' hands — with the stack, the features, and the delivery discipline to back it up."
        cta={{ label: "Start a project", href: "/contact" }}
      />
      <section className="bg-paper py-20 md:py-28">
        <div className="container grid gap-6 lg:grid-cols-2">
          {siteData.services.map((s, i) => (
            <article key={s.id} className="rounded-2xl border border-pine/10 bg-white p-8 shadow-sm md:p-10">
              <div className="flex items-start justify-between">
                <span className="outline-num text-7xl leading-none">0{i + 1}</span>
                <span className="rounded-full bg-lime/40 px-3 py-1 font-mono text-[11px] font-semibold uppercase tracking-wider text-pine">
                  {s.technologies[0]}
                </span>
              </div>
              <h2 className="mt-6 font-display text-3xl font-bold">{s.title}</h2>
              <p className="mt-3 leading-relaxed text-foreground-secondary">{s.description}</p>
              <h3 className="mt-7 font-mono text-xs font-semibold uppercase tracking-[0.2em] text-coral">What&apos;s included</h3>
              <ul className="mt-3 grid gap-2 sm:grid-cols-2">
                {s.features.map((f) => (
                  <li key={f} className="flex gap-2 text-[15px]"><span className="text-lime-deep">✓</span>{f}</li>
                ))}
              </ul>
              <div className="mt-6 flex flex-wrap gap-2 border-t border-pine/10 pt-5">
                {s.technologies.map((t) => (
                  <span key={t} className="rounded-full border border-pine/15 px-3 py-1 text-xs font-medium text-foreground-secondary">{t}</span>
                ))}
              </div>
            </article>
          ))}
        </div>
        <div className="container mt-14 text-center">
          <Link href="/contact" className="inline-block rounded-full bg-pine px-8 py-4 font-bold text-lime">
            Discuss a custom solution →
          </Link>
        </div>
      </section>
    </div>
  );
}
