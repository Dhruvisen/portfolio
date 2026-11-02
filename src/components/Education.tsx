"use client";

import { GraduationCap, Award, Calendar, MapPin, Trophy, CheckCircle2 } from "lucide-react";
import { education, certifications } from "@/data/portfolio";

export default function Education() {
  return (
    <section id="education" className="section-padding">
      <div className="container-width">
        {/* Header */}
        <div style={{ marginBottom: "3rem" }}>
          <span className="section-tag">Academic & Credentials</span>
          <h2 className="section-title">
            Education & <span className="gradient-text">Certifications</span>
          </h2>
          <p className="section-subtitle" style={{ marginTop: "0.5rem" }}>
            Formal engineering degree in Information Technology, verified competitive hackathons, and certified machine learning credentials.
          </p>
        </div>

        {/* Two Equal Columns */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))",
            gap: "2rem",
          }}
        >
          {/* Card 1: Formal Education */}
          <div className="glass-card" style={{ padding: "2rem" }}>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: "12px",
                paddingBottom: "1.25rem",
                marginBottom: "1.75rem",
                borderBottom: "1px solid var(--border-card)",
              }}
            >
              <div
                style={{
                  width: "42px",
                  height: "42px",
                  borderRadius: "12px",
                  background: "rgba(99, 102, 241, 0.12)",
                  border: "1px solid rgba(99, 102, 241, 0.25)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  flexShrink: 0,
                }}
              >
                <GraduationCap size={20} style={{ color: "var(--accent-primary)" }} />
              </div>
              <div>
                <h3 style={{ fontSize: "1.15rem", fontWeight: 700, color: "var(--text-primary)" }}>
                  Formal Education
                </h3>
                <span style={{ fontSize: "0.75rem", fontFamily: "'JetBrains Mono', monospace", color: "var(--text-muted)" }}>
                  Academic Qualifications
                </span>
              </div>
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}>
              {education.map((item) => (
                <div
                  key={item.degree}
                  style={{
                    padding: "1.25rem",
                    borderRadius: "12px",
                    background: "var(--bg-secondary)",
                    border: "1px solid var(--border-card)",
                  }}
                >
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: "0.5rem", marginBottom: "0.5rem" }}>
                    <h4 style={{ fontSize: "1rem", fontWeight: 600, color: "var(--text-primary)" }}>
                      {item.degree}
                    </h4>
                    <span
                      style={{
                        display: "inline-flex",
                        alignItems: "center",
                        gap: "5px",
                        fontSize: "0.75rem",
                        fontFamily: "'JetBrains Mono', monospace",
                        color: "var(--accent-secondary)",
                        flexShrink: 0,
                      }}
                    >
                      <Calendar size={12} />
                      {item.duration}
                    </span>
                  </div>

                  <p style={{ fontSize: "0.875rem", color: "var(--text-secondary)", marginBottom: "0.5rem" }}>
                    {item.institution}
                  </p>

                  <div style={{ display: "flex", alignItems: "center", gap: "6px", fontSize: "0.78rem", color: "var(--text-muted)" }}>
                    <MapPin size={12} />
                    <span>{item.location}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Card 2: Certifications & Achievements */}
          <div className="glass-card" style={{ padding: "2rem" }}>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: "12px",
                paddingBottom: "1.25rem",
                marginBottom: "1.75rem",
                borderBottom: "1px solid var(--border-card)",
              }}
            >
              <div
                style={{
                  width: "42px",
                  height: "42px",
                  borderRadius: "12px",
                  background: "rgba(167, 139, 250, 0.12)",
                  border: "1px solid rgba(167, 139, 250, 0.25)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  flexShrink: 0,
                }}
              >
                <Award size={20} style={{ color: "var(--accent-violet)" }} />
              </div>
              <div>
                <h3 style={{ fontSize: "1.15rem", fontWeight: 700, color: "var(--text-primary)" }}>
                  Certifications & Hackathons
                </h3>
                <span style={{ fontSize: "0.75rem", fontFamily: "'JetBrains Mono', monospace", color: "var(--text-muted)" }}>
                  Verified Coursework & Finalist Awards
                </span>
              </div>
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
              {certifications.map((cert) => {
                const isHackathon = cert.type === "hackathon";

                return (
                  <div
                    key={cert.title}
                    style={{
                      padding: "1rem 1.25rem",
                      borderRadius: "12px",
                      background: "var(--bg-secondary)",
                      border: "1px solid var(--border-card)",
                      display: "flex",
                      alignItems: "flex-start",
                      gap: "12px",
                    }}
                  >
                    <div style={{ marginTop: "3px", flexShrink: 0 }}>
                      {isHackathon ? (
                        <Trophy size={16} style={{ color: "var(--accent-violet)" }} />
                      ) : (
                        <CheckCircle2 size={16} style={{ color: "var(--accent-primary)" }} />
                      )}
                    </div>

                    <div style={{ flex: 1, minWidth: 0 }}>
                      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: "0.5rem" }}>
                        <h4 style={{ fontSize: "0.925rem", fontWeight: 600, color: "var(--text-primary)" }}>
                          {cert.title}
                        </h4>
                        <span
                          style={{
                            fontSize: "0.68rem",
                            fontFamily: "'JetBrains Mono', monospace",
                            fontWeight: 600,
                            padding: "2px 8px",
                            borderRadius: "100px",
                            background: isHackathon ? "rgba(167, 139, 250, 0.15)" : "rgba(99, 102, 241, 0.15)",
                            color: isHackathon ? "var(--accent-violet)" : "var(--accent-secondary)",
                            border: `1px solid ${isHackathon ? "rgba(167, 139, 250, 0.3)" : "rgba(99, 102, 241, 0.3)"}`,
                            flexShrink: 0,
                          }}
                        >
                          {isHackathon ? "HACKATHON" : "CERT"}
                        </span>
                      </div>

                      <p style={{ fontSize: "0.82rem", color: "var(--text-muted)", marginTop: "4px" }}>
                        {cert.issuer} {cert.detail ? `• ${cert.detail}` : ""}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
