"use client";

import React from "react";
import { siteData } from "@/lib/data";

const processSteps = [
  {
    step: "01",
    title: "Discovery",
    description:
      "We start by understanding your goals, users, and constraints — then scope a plan that's realistic about time and budget.",
  },
  {
    step: "02",
    title: "Design",
    description:
      "Wireframes and prototypes come first, so we validate the experience before writing production code.",
  },
  {
    step: "03",
    title: "Build",
    description:
      "Iterative development with regular check-ins. You see progress every week, not just at the end.",
  },
  {
    step: "04",
    title: "Ship & Support",
    description:
      "We deploy, monitor, and stay on for support — fixing issues fast and helping the product evolve.",
  },
];

const principles = [
  {
    emoji: "🧪",
    title: "Tested, maintainable code",
    desc: "Type-safe, documented, and built to be handed off cleanly.",
  },
  {
    emoji: "💬",
    title: "Transparent communication",
    desc: "Regular updates and a direct line to whoever's building your product.",
  },
  {
    emoji: "🔁",
    title: "Iterative delivery",
    desc: "Working software early and often, refined based on real feedback.",
  },
];

// Flatten + dedupe every technology across services into one toolbox list
const toolbox = Array.from(
  new Set(siteData.services.flatMap((s) => s.technologies)),
);

const Capabilities: React.FC = () => {
  return (
    <section
      id="capabilities"
      style={{
        padding: "120px 0",
        background: "#0D1120",
        position: "relative",
      }}
    >
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          height: 1,
          background:
            "linear-gradient(90deg, transparent, rgba(255,255,255,0.06), transparent)",
        }}
      />

      <div style={{ maxWidth: 1100, margin: "0 auto", padding: "0 24px" }}>
        {/* Header */}
        <div style={{ textAlign: "center", marginBottom: 72 }}>
          <div
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 8,
              marginBottom: 16,
            }}
          >
            <div
              style={{
                width: 24,
                height: 2,
                background: "linear-gradient(135deg, #3B6FFF, #7C3AED)",
                borderRadius: 1,
              }}
            />
            <span
              style={{
                fontFamily: "'DM Sans', sans-serif",
                fontSize: 12,
                fontWeight: 600,
                color: "#5B8AFF",
                letterSpacing: "0.12em",
                textTransform: "uppercase",
              }}
            >
              How We Build
            </span>
            <div
              style={{
                width: 24,
                height: 2,
                background: "linear-gradient(135deg, #7C3AED, #3B6FFF)",
                borderRadius: 1,
              }}
            />
          </div>
          <h2
            style={{
              fontFamily: "'Sora', sans-serif",
              fontSize: "clamp(32px, 4vw, 52px)",
              fontWeight: 800,
              letterSpacing: "-0.03em",
              color: "#F8FAFC",
              lineHeight: 1.1,
              marginBottom: 16,
            }}
          >
            Our{" "}
            <span
              style={{
                background: "linear-gradient(135deg, #3B6FFF 0%, #7C3AED 100%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              Capabilities
            </span>
          </h2>
          <p
            style={{
              fontFamily: "'DM Sans', sans-serif",
              fontSize: 16,
              color: "#64748B",
              lineHeight: 1.7,
              maxWidth: 520,
              margin: "0 auto",
            }}
          >
            Not what we offer — how it actually gets delivered, end to end.
          </p>
        </div>

        {/* Process — connected timeline, visually distinct from the Services grid */}
        <div style={{ marginBottom: 88 }}>
          <div
            className="capabilities-timeline"
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(4, 1fr)",
              gap: 0,
              position: "relative",
            }}
          >
            {/* Connecting line */}
            <div
              className="timeline-line"
              style={{
                position: "absolute",
                top: 23,
                left: "12.5%",
                right: "12.5%",
                height: 1,
                background:
                  "linear-gradient(90deg, rgba(59,111,255,0.5), rgba(124,58,237,0.5))",
              }}
            />
            {processSteps.map(({ step, title, description }) => (
              <div
                key={step}
                style={{
                  padding: "0 16px",
                  textAlign: "center",
                  position: "relative",
                }}
              >
                <div
                  style={{
                    width: 46,
                    height: 46,
                    margin: "0 auto 20px",
                    borderRadius: "50%",
                    background: "#0D1120",
                    border: "2px solid transparent",
                    backgroundImage:
                      "linear-gradient(#0D1120, #0D1120), linear-gradient(135deg, #3B6FFF, #7C3AED)",
                    backgroundOrigin: "border-box",
                    backgroundClip: "padding-box, border-box",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontFamily: "'Sora', sans-serif",
                    fontSize: 15,
                    fontWeight: 700,
                    color: "#F8FAFC",
                    position: "relative",
                    zIndex: 2,
                  }}
                >
                  {step}
                </div>
                <h4
                  style={{
                    fontFamily: "'Sora', sans-serif",
                    fontSize: 16,
                    fontWeight: 700,
                    color: "#F8FAFC",
                    marginBottom: 8,
                  }}
                >
                  {title}
                </h4>
                <p
                  style={{
                    fontFamily: "'DM Sans', sans-serif",
                    fontSize: 13,
                    color: "#64748B",
                    lineHeight: 1.6,
                  }}
                >
                  {description}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Principles */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
            gap: 16,
            marginBottom: 72,
          }}
        >
          {principles.map(({ emoji, title, desc }) => (
            <div
              key={title}
              style={{
                display: "flex",
                gap: 14,
                padding: "22px 24px",
                borderRadius: 16,
                border: "1px solid rgba(255,255,255,0.06)",
                background: "rgba(255,255,255,0.015)",
              }}
            >
              <span style={{ fontSize: 22, flexShrink: 0 }}>{emoji}</span>
              <div>
                <div
                  style={{
                    fontFamily: "'DM Sans', sans-serif",
                    fontSize: 14,
                    fontWeight: 600,
                    color: "#E2E8F0",
                    marginBottom: 4,
                  }}
                >
                  {title}
                </div>
                <div
                  style={{
                    fontFamily: "'DM Sans', sans-serif",
                    fontSize: 13,
                    color: "#64748B",
                    lineHeight: 1.6,
                  }}
                >
                  {desc}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Toolbox — one flowing badge cloud, not a grid of cards */}
        <div
          style={{
            borderRadius: 20,
            border: "1px solid rgba(255,255,255,0.06)",
            background: "rgba(255,255,255,0.015)",
            padding: "36px 40px",
            marginBottom: 56,
            textAlign: "center",
          }}
        >
          <div
            style={{
              fontFamily: "'DM Sans', sans-serif",
              fontSize: 11,
              fontWeight: 600,
              color: "#64748B",
              textTransform: "uppercase",
              letterSpacing: "0.1em",
              marginBottom: 20,
            }}
          >
            The Toolbox
          </div>
          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              justifyContent: "center",
              gap: 10,
            }}
          >
            {toolbox.map((tech) => (
              <span
                key={tech}
                style={{
                  padding: "7px 16px",
                  borderRadius: 100,
                  background: "rgba(59, 111, 255, 0.07)",
                  border: "1px solid rgba(59, 111, 255, 0.15)",
                  fontFamily: "'DM Sans', sans-serif",
                  fontSize: 13,
                  fontWeight: 500,
                  color: "#94A3B8",
                }}
              >
                {tech}
              </span>
            ))}
          </div>
        </div>

        {/* CTA */}
        <div style={{ textAlign: "center" }}>
          <p
            style={{
              fontFamily: "'DM Sans', sans-serif",
              fontSize: 16,
              color: "#64748B",
              marginBottom: 20,
            }}
          >
            Have a project in mind?
          </p>
          <a
            href="/contact"
            style={{
              display: "inline-block",
              padding: "14px 32px",
              borderRadius: 12,
              background: "linear-gradient(135deg, #3B6FFF 0%, #7C3AED 100%)",
              border: "none",
              cursor: "pointer",
              fontFamily: "'DM Sans', sans-serif",
              fontSize: 15,
              fontWeight: 600,
              color: "white",
              textDecoration: "none",
              boxShadow: "0 8px 32px rgba(59, 111, 255, 0.3)",
              transition: "all 0.25s ease",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = "translateY(-2px)";
              e.currentTarget.style.boxShadow =
                "0 12px 40px rgba(59, 111, 255, 0.45)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = "translateY(0)";
              e.currentTarget.style.boxShadow =
                "0 8px 32px rgba(59, 111, 255, 0.3)";
            }}
          >
            Start Your Project
          </a>
        </div>
      </div>

      <style>{`
        @media (max-width: 760px) {
          .capabilities-timeline { grid-template-columns: 1fr !important; gap: 32px !important; }
          .timeline-line { display: none; }
        }
      `}</style>
    </section>
  );
};

export default Capabilities;
