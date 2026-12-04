import Link from "next/link";
import { siteData } from "@/lib/data";
import PageHero from "@/components/v2/PageHero";
import ProofBar from "@/components/v2/ProofBar";

const steps = ["Discovery", "Design", "Build", "Ship & Support"];

export default function AboutPage() {
  return (
    <div className="bg-cream">
      <PageHero
        eyebrow="About / Team"
        title={<>A team that <span className="text-lime">ships.</span></>}
        intro={siteData.company.description}
        cta={{ label: "Work with us", href: "/contact" }}
      />
      <section className="bg-paper py-20 md:py-28">
        <div className="container">
          <ProofBar />
          <h2 className="mt-20 text-4xl font-extrabold md:text-5xl">How we build</h2>
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map((step, i) => (
              <div key={step} className="rounded-2xl border border-pine/10 bg-white p-7">
                <span className="outline-num text-6xl leading-none">0{i + 1}</span>
                <h3 className="mt-5 font-display text-2xl font-bold">{step}</h3>
                <p className="mt-2 text-sm leading-relaxed text-foreground-secondary">
                  {step === "Discovery" && "Understand the problem before writing a line of code."}
                  {step === "Design" && "User-centred design that delights and converts."}
                  {step === "Build" && "Tested, maintainable code, delivered iteratively."}
                  {step === "Ship & Support" && "Launch, measure, and keep improving — with 24/7 support."}
                </p>
              </div>
            ))}
          </div>

          <h2 className="mt-20 text-4xl font-extrabold md:text-5xl">Meet our leadership</h2>
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {siteData.team.map((member) => (
              <article key={member.id} className="rounded-2xl bg-pine p-7 text-white">
                <div className="flex h-14 w-14 items-center justify-center rounded-full bg-lime font-display text-xl font-bold text-pine">
                  {member.name.split(" ").map((n) => n[0]).join("")}
                </div>
                <h3 className="mt-5 font-display text-xl font-bold">{member.name}</h3>
                <p className="font-mono text-xs uppercase tracking-[0.15em] text-lime">{member.position}</p>
                <p className="mt-3 text-sm leading-relaxed text-white/70">{member.bio}</p>
              </article>
            ))}
          </div>

          <div className="mt-16 rounded-2xl bg-coral p-8 text-white md:p-10">
            <h2 className="text-3xl font-extrabold md:text-4xl">Offices</h2>
            <p className="mt-3 text-white/85">{siteData.contact.officeLocations.join(" · ")}</p>
            <Link href="/contact" className="mt-6 inline-block rounded-full bg-pine px-7 py-3.5 font-bold text-lime">
              Get in touch →
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
