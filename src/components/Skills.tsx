"use client";

/**
 * Skills Component
 * -----------------------------------------------------------------------------
 * Editorial 4-column card grid matching divyanshshukla.dev/#skills using
 * Dhruvi's verified skills from portfolio.ts.
 * Includes an optional toggle for the interactive 3D SkillsOrbiter3D view.
 */

import { useState, useMemo } from "react";
import dynamic from "next/dynamic";
import { Box } from "lucide-react";
import { skills } from "@/data/portfolio";

const SkillsOrbiter3D = dynamic(() => import("@/components/3d/SkillsOrbiter3D"), {
  ssr: false,
});

interface SkillGroup {
  title: string;
  hue: string;
  items: string[];
}

export default function Skills() {
  const [activeCategory, setActiveCategory] = useState<string | null>(null);
  const [show3D, setShow3D] = useState(false);

  // Organize Dhruvi's verified skills into 4 balanced editorial columns
  const fourGroups: SkillGroup[] = useMemo(
    () => [
      {
        title: "Generative AI & Agents",
        hue: "var(--accent)",
        items: [
          ...skills["Generative AI & LLMs"].map((s) => s.name),
          ...skills["Frameworks & Orchestration"].map((s) => s.name),
        ],
      },
      {
        title: "AI, ML & Vision",
        hue: "var(--accent-2)",
        items: skills["AI / ML"].map((s) => s.name),
      },
      {
        title: "Backend & Databases",
        hue: "var(--accent-3)",
        items: [
          ...skills["Languages & Backend"].map((s) => s.name),
          ...skills["Data & Databases"].map((s) => s.name),
        ],
      },
      {
        title: "Automation & Tooling",
        hue: "var(--accent)",
        items: [
          ...skills["Libraries & Tools"].map((s) => s.name),
          ...skills["Platforms & Visualization"].map((s) => s.name),
        ],
      },
    ],
    []
  );

  const visibleGroups = fourGroups.filter(
    (g) => activeCategory === null || activeCategory === g.title
  );

  return (
    <section id="skills" className="section-padding">
      <div className="container-width">
        {/* Section Header */}
        <div
          className="reveal-on-scroll"
          style={{
            display: "flex",
            flexWrap: "wrap",
            alignItems: "flex-end",
            justifyContent: "space-between",
            gap: "1rem",
            marginBottom: "2.5rem",
          }}
        >
          <div>
            <p
              style={{
                fontFamily: "'Geist Mono', monospace",
                fontSize: "0.75rem",
                letterSpacing: "0.2em",
                textTransform: "uppercase",
                color: "var(--muted)",
                marginBottom: "0.75rem",
              }}
            >
              <span style={{ color: "var(--accent)" }}>(04)</span> Toolkit
            </p>
            <h2
              style={{
                fontFamily: "'Instrument Serif', Georgia, serif",
                fontSize: "clamp(2.5rem, 5.5vw, 4.25rem)",
                fontWeight: 400,
                lineHeight: 0.95,
                letterSpacing: "-0.02em",
                color: "var(--ink)",
                maxWidth: "760px",
              }}
            >
              The stack behind the{" "}
              <em className="gradient-text">answers</em>.
            </h2>
          </div>

          <button
            onClick={() => setShow3D((prev) => !prev)}
            className="btn-secondary"
            style={{
              fontFamily: "'Geist Mono', monospace",
              fontSize: "0.76rem",
              padding: "0.55rem 1.1rem",
            }}
          >
            <Box size={14} style={{ color: "var(--accent)" }} />
            {show3D ? "Hide 3D Cluster" : "3D Skill Cluster"}
          </button>
        </div>

        {/* Optional 3D Skills Orbiter */}
        {show3D && (
          <div style={{ marginBottom: "2rem" }}>
            <SkillsOrbiter3D activeCategory={null} />
          </div>
        )}

        {/* Filter Pills */}
        <div
          className="reveal-on-scroll"
          style={{
            display: "flex",
            flexWrap: "wrap",
            gap: "0.5rem",
            marginBottom: "2rem",
          }}
        >
          <button
            onClick={() => setActiveCategory(null)}
            style={{
              padding: "6px 14px",
              borderRadius: "9999px",
              fontSize: "0.76rem",
              fontWeight: 500,
              fontFamily: "'Geist Mono', monospace",
              background:
                activeCategory === null
                  ? "rgba(124, 155, 255, 0.16)"
                  : "var(--glass)",
              color:
                activeCategory === null ? "var(--ink)" : "var(--muted)",
              border: `1px solid ${
                activeCategory === null ? "var(--accent)" : "var(--line)"
              }`,
              cursor: "pointer",
              transition: "all 0.2s ease",
            }}
          >
            All
          </button>
          {fourGroups.map((group) => {
            const isActive = activeCategory === group.title;
            return (
              <button
                key={group.title}
                onClick={() =>
                  setActiveCategory(isActive ? null : group.title)
                }
                style={{
                  padding: "6px 14px",
                  borderRadius: "9999px",
                  fontSize: "0.76rem",
                  fontWeight: 500,
                  fontFamily: "'Geist Mono', monospace",
                  background: isActive
                    ? "rgba(124, 155, 255, 0.14)"
                    : "var(--glass)",
                  color: isActive ? "var(--ink)" : "var(--muted)",
                  border: `1px solid ${
                    isActive ? group.hue : "var(--line)"
                  }`,
                  cursor: "pointer",
                  transition: "all 0.2s ease",
                }}
              >
                {group.title}
              </button>
            );
          })}
        </div>

        {/* 4-Column Reference Card Grid */}
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-4">
          {visibleGroups.map((group, idx) => (
            <div key={group.title} className="reveal-on-scroll h-full">
              <div
                className="ref-card h-full p-7"
                style={{ "--hue": group.hue } as React.CSSProperties}
              >
                <div className="mesh" aria-hidden="true" />

                <p
                  style={{
                    fontFamily: "'Geist Mono', monospace",
                    fontSize: "0.72rem",
                    letterSpacing: "0.2em",
                    color: "var(--muted)",
                    textTransform: "uppercase",
                  }}
                >
                  {String(idx + 1).padStart(2, "0")}
                </p>

                <h3
                  style={{
                    marginTop: "1.35rem",
                    fontFamily: "'Instrument Serif', Georgia, serif",
                    fontSize: "1.85rem",
                    fontWeight: 400,
                    lineHeight: 1.08,
                    color: "var(--ink)",
                  }}
                >
                  {group.title}
                </h3>

                <ul
                  style={{
                    marginTop: "1.25rem",
                    listStyle: "none",
                    padding: 0,
                  }}
                >
                  {group.items.map((item, sIdx) => (
                    <li
                      key={item}
                      style={{
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "space-between",
                        gap: "0.75rem",
                        padding: "0.6rem 0",
                        fontSize: "0.9rem",
                        color: "var(--ink)",
                        borderTop:
                          sIdx === 0 ? "none" : "1px solid var(--line)",
                      }}
                    >
                      <span>{item}</span>
                      <span
                        aria-hidden="true"
                        style={{
                          width: "6px",
                          height: "6px",
                          borderRadius: "9999px",
                          background: group.hue,
                          flexShrink: 0,
                        }}
                      />
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
