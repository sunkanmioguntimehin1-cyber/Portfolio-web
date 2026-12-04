"use client";

import React, { useState } from "react";
import Link from "next/link";
import { siteData } from "@/lib/data";

const categories = ["All", ...Array.from(new Set(siteData.portfolio.map((p) => p.category)))];

export default function WorkFilter() {
  const [active, setActive] = useState("All");
  const shown = active === "All" ? siteData.portfolio : siteData.portfolio.filter((p) => p.category === active);
  return (
    <div>
      <div className="flex flex-wrap gap-2">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setActive(cat)}
            aria-pressed={active === cat}
            className={`rounded-full px-5 py-2.5 text-sm font-bold transition ${
              active === cat ? "bg-pine text-lime" : "border border-pine/15 bg-white text-foreground-secondary hover:border-pine"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>
      <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {shown.map((project, i) => (
          <article key={project.id} className="flex flex-col rounded-2xl border border-pine/10 bg-white p-7 shadow-sm transition hover:-translate-y-1">
            <div className="flex items-start justify-between gap-4">
              <span className="outline-num text-6xl leading-none">0{i + 1}</span>
              <span className="rounded-full bg-lime/40 px-3 py-1 font-mono text-[11px] font-semibold uppercase tracking-wider text-pine">
                {project.category}
              </span>
            </div>
            <h3 className="mt-6 font-display text-2xl font-bold">{project.title}</h3>
            <p className="mt-3 flex-1 leading-relaxed text-foreground-secondary">{project.description}</p>
            <div className="mt-6 flex flex-wrap gap-2">
              {project.technologies.map((t) => (
                <span key={t} className="rounded-full border border-pine/15 px-3 py-1 text-xs font-medium text-foreground-secondary">
                  {t}
                </span>
              ))}
            </div>
            <Link href="/contact" className="mt-6 text-sm font-bold text-coral hover:underline">
              Start a project like this →
            </Link>
          </article>
        ))}
      </div>
      <p className="mt-8 text-sm text-foreground-muted">
        Showing {shown.length} of {siteData.portfolio.length} projects.
      </p>
    </div>
  );
}
