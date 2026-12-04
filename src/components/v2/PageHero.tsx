import React from "react";
import Link from "next/link";

export default function PageHero({
  eyebrow,
  title,
  intro,
  cta,
}: {
  eyebrow: string;
  title: React.ReactNode;
  intro: string;
  cta?: { label: string; href: string };
}) {
  return (
    <section className="bg-pine text-white">
      <div className="container py-20 md:py-28">
        <p className="font-mono text-xs font-semibold uppercase tracking-[0.25em] text-lime">
          {eyebrow}
        </p>
        <h1 className="mt-5 max-w-4xl text-5xl font-extrabold leading-[1.02] md:text-7xl">
          {title}
        </h1>
        <p className="mt-6 max-w-2xl text-lg leading-relaxed text-white/70">{intro}</p>
        {cta && (
          <Link
            href={cta.href}
            className="mt-10 inline-block rounded-full bg-lime px-7 py-3.5 text-base font-bold text-pine transition hover:-translate-y-0.5"
          >
            {cta.label} →
          </Link>
        )}
      </div>
    </section>
  );
}
