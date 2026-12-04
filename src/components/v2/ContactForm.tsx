"use client";

import React, { useState } from "react";
import { siteData } from "@/lib/data";

/**
 * No fake submission: the form builds a mailto to hello@supersoft.com
 * and opens the visitor's own email app.
 */
export default function ContactForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [company, setCompany] = useState("");
  const [details, setDetails] = useState("");
  const [notice, setNotice] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(
      `Project enquiry${name ? ` from ${name}` : ""}${company ? ` — ${company}` : ""}`,
    );
    const body = encodeURIComponent(
      [`Name: ${name}`, `Email: ${email}`, `Company: ${company}`, "", "Project details:", details].join("\n"),
    );
    setNotice("Opening your email app — your message is addressed to hello@supersoft.com.");
    window.location.href = `mailto:${siteData.contact.email}?subject=${subject}&body=${body}`;
  };

  const inputCls =
    "w-full rounded-xl border border-pine/15 bg-white px-4 py-3 text-[15px] outline-none placeholder:text-foreground-muted focus:border-pine focus:ring-2 focus:ring-lime/60";

  return (
    <form onSubmit={handleSubmit} className="rounded-2xl border border-pine/10 bg-white p-6 shadow-sm md:p-8">
      <div className="grid gap-4 sm:grid-cols-2">
        <input className={inputCls} placeholder="Full name" value={name} onChange={(e) => setName(e.target.value)} required />
        <input className={inputCls} type="email" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} required />
        <input className={`${inputCls} sm:col-span-2`} placeholder="Company name" value={company} onChange={(e) => setCompany(e.target.value)} />
        <textarea
          className={`${inputCls} min-h-32 sm:col-span-2`}
          placeholder="Project details — what are you trying to ship?"
          value={details}
          onChange={(e) => setDetails(e.target.value)}
          required
        />
      </div>
      <button
        type="submit"
        className="mt-6 w-full rounded-full bg-pine px-6 py-3.5 text-base font-bold text-lime transition hover:-translate-y-0.5"
      >
        Send Message →
      </button>
      <p className="mt-4 text-center text-sm text-foreground-muted">
        This opens your email app addressed to {siteData.contact.email} — nothing is submitted here.
      </p>
      {notice && <p className="mt-3 rounded-xl bg-lime/30 px-4 py-3 text-sm font-medium text-pine">{notice}</p>}
    </form>
  );
}
