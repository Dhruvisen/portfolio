"use client";

import { education, certifications } from "@/data/portfolio";

export default function Education() {
  return (
    <section id="education" className="section-padding">
      <div className="container-width">
        <div className="reveal-on-scroll" style={{ marginBottom: "2.5rem" }}>
          <p
            style={{
              fontFamily: "'Geist Mono', monospace",
              fontSize: "0.75rem",
              letterSpacing: "0.2em",
              textTransform: "uppercase",
              color: "var(--muted)",
              marginBottom: "0.65rem",
            }}
          >
            <span style={{ color: "var(--accent)" }}>(05)</span> Background
          </p>
          <h2
            style={{
              fontFamily: "'Instrument Serif', Georgia, serif",
              fontSize: "clamp(2.5rem, 5.5vw, 4.25rem)",
              fontWeight: 400,
              lineHeight: 0.95,
              letterSpacing: "-0.02em",
              color: "var(--ink)",
            }}
          >
            Education &amp; <em className="gradient-text">credentials</em>.
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {/* Card 1: Education */}
          <div
            className="ref-card reveal-on-scroll p-7 sm:p-8"
            style={{ "--hue": "var(--accent)" } as React.CSSProperties}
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
              01 · Academic
            </p>
            <h3
              style={{
                marginTop: "1rem",
                fontFamily: "'Instrument Serif', Georgia, serif",
                fontSize: "1.85rem",
                fontWeight: 400,
                color: "var(--ink)",
              }}
            >
              Education
            </h3>

            <ul style={{ marginTop: "1.25rem", listStyle: "none", padding: 0 }}>
              {education.map((ed, idx) => (
                <li
                  key={ed.degree}
                  style={{
                    padding: "0.9rem 0",
                    borderTop: idx === 0 ? "none" : "1px solid var(--line)",
                  }}
                >
                  <div
                    style={{
                      display: "flex",
                      flexWrap: "wrap",
                      alignItems: "baseline",
                      justifyContent: "space-between",
                      gap: "0.5rem",
                      marginBottom: "0.25rem",
                    }}
                  >
                    <span
                      style={{
                        fontSize: "0.95rem",
                        fontWeight: 600,
                        color: "var(--ink)",
                      }}
                    >
                      {ed.degree}
                    </span>
                    <span
                      style={{
                        fontFamily: "'Geist Mono', monospace",
                        fontSize: "0.74rem",
                        color: "var(--accent)",
                      }}
                    >
                      {ed.duration}
                    </span>
                  </div>
                  <div style={{ fontSize: "0.86rem", color: "var(--text-secondary)" }}>
                    {ed.institution}
                  </div>
                  <div
                    style={{
                      fontFamily: "'Geist Mono', monospace",
                      fontSize: "0.74rem",
                      color: "var(--muted)",
                      marginTop: "0.2rem",
                    }}
                  >
                    {ed.location}
                  </div>
                </li>
              ))}
            </ul>
          </div>

          {/* Card 2: Certifications & Achievements */}
          <div
            className="ref-card reveal-on-scroll p-7 sm:p-8"
            style={{ "--hue": "var(--accent-2)" } as React.CSSProperties}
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
              02 · Verified
            </p>
            <h3
              style={{
                marginTop: "1rem",
                fontFamily: "'Instrument Serif', Georgia, serif",
                fontSize: "1.85rem",
                fontWeight: 400,
                color: "var(--ink)",
              }}
            >
              Certifications &amp; Hackathons
            </h3>

            <ul style={{ marginTop: "1.25rem", listStyle: "none", padding: 0 }}>
              {certifications.map((cert, idx) => {
                const isHackathon = cert.type === "hackathon";
                return (
                  <li
                    key={cert.title}
                    style={{
                      display: "flex",
                      alignItems: "flex-start",
                      justifyContent: "space-between",
                      gap: "0.75rem",
                      padding: "0.75rem 0",
                      borderTop: idx === 0 ? "none" : "1px solid var(--line)",
                    }}
                  >
                    <div>
                      <div
                        style={{
                          fontSize: "0.9rem",
                          fontWeight: 500,
                          color: "var(--ink)",
                        }}
                      >
                        {cert.title}
                      </div>
                      <div
                        style={{
                          fontSize: "0.78rem",
                          color: "var(--muted)",
                          marginTop: "0.15rem",
                        }}
                      >
                        {cert.issuer}
                        {cert.detail ? ` · ${cert.detail}` : ""}
                      </div>
                    </div>
                    <span
                      style={{
                        flexShrink: 0,
                        fontSize: "0.68rem",
                        padding: "2px 8px",
                        borderRadius: "9999px",
                        fontFamily: "'Geist Mono', monospace",
                        fontWeight: 500,
                        background: isHackathon
                          ? "rgba(192, 132, 252, 0.14)"
                          : "rgba(124, 155, 255, 0.12)",
                        color: isHackathon ? "var(--accent-2)" : "var(--accent)",
                        border: `1px solid ${
                          isHackathon
                            ? "rgba(192, 132, 252, 0.3)"
                            : "rgba(124, 155, 255, 0.25)"
                        }`,
                      }}
                    >
                      {isHackathon ? "HACKATHON" : "CERT"}
                    </span>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
