import { siteData } from "@/lib/data";
import PageHero from "@/components/v2/PageHero";
import ContactForm from "@/components/v2/ContactForm";
import Faq from "@/components/v2/Faq";

export default function ContactPage() {
  return (
    <div className="bg-cream">
      <PageHero
        eyebrow="Contact"
        title={<>Ready to <span className="text-lime">ship it?</span></>}
        intro={siteData.contact.subtitle}
      />
      <section className="bg-paper py-20 md:py-28">
        <div className="container grid gap-10 lg:grid-cols-[1fr_1.2fr]">
          <div>
            <h2 className="font-display text-3xl font-bold">Talk to a human</h2>
            <dl className="mt-8 space-y-6">
              <div>
                <dt className="font-mono text-xs uppercase tracking-[0.2em] text-coral">Email</dt>
                <dd className="mt-1"><a href={`mailto:${siteData.contact.email}`} className="text-lg font-bold text-pine hover:underline">{siteData.contact.email}</a></dd>
              </div>
              <div>
                <dt className="font-mono text-xs uppercase tracking-[0.2em] text-coral">Phone</dt>
                <dd className="mt-1 text-lg font-bold text-pine">{siteData.contact.phone}</dd>
              </div>
              <div>
                <dt className="font-mono text-xs uppercase tracking-[0.2em] text-coral">Address</dt>
                <dd className="mt-1 text-lg font-bold text-pine">{siteData.contact.address}</dd>
              </div>
              <div>
                <dt className="font-mono text-xs uppercase tracking-[0.2em] text-coral">Offices</dt>
                <dd className="mt-1 leading-relaxed text-foreground-secondary">{siteData.contact.officeLocations.join(" · ")}</dd>
              </div>
            </dl>
            <p className="mt-8 rounded-2xl bg-pine p-6 text-white">
              <span className="font-mono text-xs uppercase tracking-[0.2em] text-lime">Response time</span>
              <span className="mt-2 block font-display text-2xl font-bold">48h average · 24/7 support once we start</span>
            </p>
          </div>
          <ContactForm />
        </div>
      </section>
      <Faq />
    </div>
  );
}
