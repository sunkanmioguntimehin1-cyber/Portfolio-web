import PageHero from "@/components/v2/PageHero";
import WorkFilter from "@/components/v2/WorkFilter";

export default function WorkPage() {
  return (
    <div className="bg-cream">
      <PageHero
        eyebrow="Work / Portfolio"
        title={<>The work <span className="text-lime">speaks.</span></>}
        intro="Six products, shipped. Filter by industry, then tell us which one looks most like the product you want to build."
        cta={{ label: "Start a project like these", href: "/contact" }}
      />
      <section className="bg-paper py-20 md:py-28">
        <div className="container">
          <WorkFilter />
        </div>
      </section>
    </div>
  );
}
