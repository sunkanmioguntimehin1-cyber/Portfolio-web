import React from "react";
import Link from "next/link";
import { siteData } from "@/lib/data";

const Footer: React.FC = () => {
  const year = new Date().getFullYear();
  return (
    <footer className="bg-pine-deep text-white/70">
      <div className="container">
        <div className="grid gap-10 border-b border-white/10 py-16 md:grid-cols-[2fr_1fr_1fr_1fr]">
          <div>
            <Link href="/" className="flex items-center gap-2.5">
              <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-lime font-display text-base font-bold text-pine">S</span>
              <span className="font-display text-lg font-bold text-white">{siteData.company.name}</span>
            </Link>
            <p className="mt-4 max-w-xs text-sm leading-relaxed">
              Products shipped, not promised. Web, mobile, and AI — built by a team that delivers.
            </p>
            <p className="mt-6 font-mono text-xs uppercase tracking-[0.2em] text-lime">
              {siteData.contact.email}
            </p>
          </div>
          {[
            { title: "Pages", items: siteData.footer.quickLinks },
            { title: "Services", items: siteData.footer.services },
            { title: "Industries", items: siteData.footer.industries },
          ].map(({ title, items }) => (
            <div key={title}>
              <h4 className="mb-5 font-mono text-xs font-semibold uppercase tracking-[0.2em] text-white">{title}</h4>
              <ul className="flex flex-col gap-2.5">
                {items.map((item) => (
                  <li key={item.name}>
                    <Link href={item.href} className="text-sm transition hover:text-lime">
                      {item.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="flex flex-wrap items-center justify-between gap-4 py-6 text-[13px] text-white/40">
          <p>© {year} {siteData.company.name}. All rights reserved.</p>
          <p className="font-mono text-xs">Silicon Valley · New York · London · Singapore</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
