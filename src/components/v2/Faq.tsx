"use client";

import React, { useState } from "react";
import { faqItems } from "@/lib/data";

export default function Faq() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section className="bg-paper py-20 md:py-28">
      <div className="container max-w-4xl">
        <p className="font-mono text-xs font-semibold uppercase tracking-[0.25em] text-coral">
          07 — Questions
        </p>
        <h2 className="mt-4 text-4xl font-extrabold md:text-5xl">Asked, answered.</h2>
        <div className="mt-10 divide-y divide-pine/10 border-y border-pine/10">
          {faqItems.map((item, i) => (
            <div key={item.q}>
              <button
                onClick={() => setOpen(open === i ? null : i)}
                className="flex w-full items-center justify-between gap-6 py-6 text-left"
                aria-expanded={open === i}
              >
                <span className="font-display text-lg font-bold md:text-xl">{item.q}</span>
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-pine font-mono text-lg text-lime">
                  {open === i ? "−" : "+"}
                </span>
              </button>
              {open === i && (
                <p className="max-w-3xl pb-6 leading-relaxed text-foreground-secondary">{item.a}</p>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
