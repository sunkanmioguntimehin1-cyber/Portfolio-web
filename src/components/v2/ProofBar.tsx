import React from "react";
import { siteData } from "@/lib/data";

/** Proof numbers rendered directly — no count-up from 0. */
export default function ProofBar({ dark = false }: { dark?: boolean }) {
  return (
    <div
      className={`grid grid-cols-2 gap-px overflow-hidden rounded-2xl border md:grid-cols-4 ${
        dark ? "border-white/10 bg-white/10" : "border-pine/10 bg-pine/10"
      }`}
    >
      {siteData.stats.map((stat) => (
        <div
          key={stat.label}
          className={`px-6 py-8 text-center ${dark ? "bg-pine-surface" : "bg-white"}`}
        >
          <div className="font-display text-4xl font-extrabold tracking-tight text-pine md:text-5xl">
            <span className={dark ? "text-lime" : "text-pine"}>
              {stat.number}
              {stat.suffix}
            </span>
          </div>
          <div className="mt-2 font-mono text-[11px] uppercase tracking-[0.15em] text-foreground-muted">
            {stat.label}
          </div>
        </div>
      ))}
    </div>
  );
}
