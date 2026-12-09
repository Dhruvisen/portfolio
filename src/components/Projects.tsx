"use client";

/**
 * Projects Component
 * -----------------------------------------------------------------------------
 * Editorial showcase matching the reference layout:
 * - Top 2-column flagship cards with problem/solution highlights & mesh glow
 * - Full-width horizontal project rows below with circular action indicator
 * - Interactive ProjectModal on click with full architecture pipeline
 */

import { useState } from "react";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { GithubIcon } from "@/components/BrandIcons";
import { projects } from "@/data/portfolio";

function ProjectModal({
  project,
  onClose,
}: {
  project: (typeof projects)[0];
  onClose: () => void;
}) {
  return (
    <div
      role="dialog"
      aria-modal="true"
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 100,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "1rem",
        background: "rgba(0,0,0,0.85)",
        backdropFilter: "blur(12px)",
      }}
      onClick={onClose}
    >
      <div
        style={{
          background: "var(--bg-elev)",
          border: "1px solid var(--border-hover)",
          borderRadius: "24px",
          padding: "2rem",
          maxWidth: "720px",
          width: "100%",
          maxHeight: "85vh",
          overflowY: "auto",
          boxShadow: "0 25px 60px -12px rgba(124, 155, 255, 0.25)",
        }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "flex-start",
            marginBottom: "1.5rem",
          }}
        >
          <div>
            <span
              className="category-pill"
              style={{ marginBottom: "0.5rem", display: "inline-block" }}
            >
              {project.category}
            </span>
            <h2
              style={{
                fontFamily: "'Instrument Serif', Georgia, serif",
                fontSize: "2rem",
                fontWeight: 400,
                color: "var(--ink)",
                marginTop: "0.375rem",
              }}
            >
              {project.name}
            </h2>
            <p
              style={{
                fontSize: "0.95rem",
                color: "var(--muted)",
                marginTop: "0.375rem",
              }}
            >
              {project.tagline}
            </p>
          </div>
          <button
            onClick={onClose}
            aria-label="Close"
            style={{
              background: "var(--glass)",
              border: "1px solid var(--line)",
              borderRadius: "9999px",
              width: "36px",
              height: "36px",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              cursor: "pointer",
              color: "var(--muted)",
              flexShrink: 0,
              marginLeft: "1rem",
            }}
          >
            ✕
          </button>
        </div>

        {/* Problem & Solution */}
        {project.problem && (
          <div style={{ marginBottom: "1.5rem" }}>
            <h3
              style={{
                fontFamily: "'Geist Mono', monospace",
                fontSize: "0.75rem",
                letterSpacing: "0.15em",
                textTransform: "uppercase",
                color: "var(--accent)",
                marginBottom: "0.5rem",
              }}
            >
              Problem Statement
            </h3>
            <p
              style={{
                fontSize: "0.9rem",
                color: "var(--text-secondary)",
                lineHeight: 1.7,
              }}
            >
              {project.problem}
            </p>
          </div>
        )}
        {project.solution && (
          <div style={{ marginBottom: "1.5rem" }}>
            <h3
              style={{
                fontFamily: "'Geist Mono', monospace",
                fontSize: "0.75rem",
                letterSpacing: "0.15em",
                textTransform: "uppercase",
                color: "var(--accent-2)",
                marginBottom: "0.5rem",
              }}
            >
              Architectural Solution
            </h3>
            <p
              style={{
                fontSize: "0.9rem",
                color: "var(--text-secondary)",
                lineHeight: 1.7,
              }}
            >
              {project.solution}
            </p>
          </div>
        )}

        {/* Pipeline Flow */}
        {project.architecture && project.architecture.length > 0 && (
          <div style={{ marginBottom: "1.5rem" }}>
            <h3
              style={{
                fontFamily: "'Geist Mono', monospace",
                fontSize: "0.75rem",
                letterSpacing: "0.15em",
                textTransform: "uppercase",
                color: "var(--accent)",
                marginBottom: "0.875rem",
              }}
            >
              Pipeline Architecture
            </h3>
            <div
              style={{
                display: "flex",
                flexWrap: "wrap",
                gap: "0.5rem",
                alignItems: "center",
                padding: "1.25rem",
                background: "var(--glass)",
                borderRadius: "14px",
                border: "1px solid var(--line)",
              }}
            >
              {project.architecture.map((step, i) => (
                <div
                  key={step.label}
                  style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}
                >
                  <div
                    style={{
                      padding: "6px 14px",
                      borderRadius: "8px",
                      background: "rgba(124,155,255,0.12)",
                      border: "1px solid rgba(124,155,255,0.25)",
                      fontSize: "0.78rem",
                      fontFamily: "'Geist Mono', monospace",
                      color: "var(--ink)",
                    }}
                  >
                    {step.label}
                  </div>
                  {i < project.architecture!.length - 1 && (
                    <span style={{ color: "var(--muted)", fontSize: "0.75rem" }}>
                      →
                    </span>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Technologies */}
        <div style={{ marginBottom: "1.5rem" }}>
          <h3
            style={{
              fontFamily: "'Geist Mono', monospace",
              fontSize: "0.75rem",
              letterSpacing: "0.15em",
              textTransform: "uppercase",
              color: "var(--muted)",
              marginBottom: "0.75rem",
            }}
          >
            Technologies Used
          </h3>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "6px" }}>
            {project.technologies.map((t) => (
              <span key={t} className="tech-badge">
                {t}
              </span>
            ))}
          </div>
        </div>

        {/* Footer Actions */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            paddingTop: "1rem",
            borderTop: "1px solid var(--line)",
          }}
        >
          {project.github ? (
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary"
              style={{ fontSize: "0.82rem", padding: "8px 18px" }}
            >
              <GithubIcon size={14} />
              View on GitHub
            </a>
          ) : (
            <span
              style={{
                fontSize: "0.78rem",
                fontFamily: "'Geist Mono', monospace",
                color: "var(--muted)",
              }}
            >
              {project.status || "Production Deployment"}
            </span>
          )}

          <button
            onClick={onClose}
            className="btn-secondary"
            style={{ fontSize: "0.82rem", padding: "8px 18px" }}
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}

export default function Projects() {
  const [selectedProject, setSelectedProject] = useState<
    (typeof projects)[0] | null
  >(null);

  const flagshipProjects = projects.slice(0, 2);
  const secondaryProjects = projects.slice(2);

  return (
    <section id="projects" className="section-padding">
      <div className="container-width">
        {/* Section Header */}
        <div className="reveal-on-scroll" style={{ marginBottom: "2.75rem" }}>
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
            <span style={{ color: "var(--accent)" }}>(03)</span> Selected Work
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
            Systems that <em className="gradient-text">ship</em>.
          </h2>
          <p
            style={{
              fontSize: "0.95rem",
              color: "var(--muted)",
              marginTop: "0.75rem",
              maxWidth: "560px",
            }}
          >
            Click any project card to inspect full problem statements, architecture pipelines, and repositories.
          </p>
        </div>

        {/* Top 2-Column Flagship Cards */}
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
          {flagshipProjects.map((project, idx) => (
            <div
              key={project.id}
              data-cursor="READ"
              onClick={() => setSelectedProject(project)}
              className="ref-card group cursor-pointer p-7 sm:p-9"
              style={
                {
                  "--hue": idx === 0 ? "var(--accent)" : "var(--accent-2)",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                } as React.CSSProperties
              }
            >
              <div className="mesh" aria-hidden="true" />

              <div>
                {/* Title & Category */}
                <h3
                  style={{
                    fontFamily: "'Instrument Serif', Georgia, serif",
                    fontSize: "clamp(1.75rem, 3vw, 2.25rem)",
                    fontWeight: 400,
                    lineHeight: 1.08,
                    color: "var(--ink)",
                    marginBottom: "0.45rem",
                  }}
                >
                  {project.name}
                </h3>
                <p
                  style={{
                    fontFamily: "'Geist Mono', monospace",
                    fontSize: "0.72rem",
                    letterSpacing: "0.16em",
                    textTransform: "uppercase",
                    color: "var(--accent)",
                    marginBottom: "1.25rem",
                  }}
                >
                  {project.status} · {project.category}
                </p>

                {/* Description */}
                <p
                  style={{
                    fontSize: "0.92rem",
                    color: "var(--text-secondary)",
                    lineHeight: 1.65,
                    marginBottom: "1.35rem",
                  }}
                >
                  {project.description}
                </p>

                {/* Key Problem & Solution Highlights */}
                <div
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    gap: "0.85rem",
                    marginBottom: "1.75rem",
                  }}
                >
                  {project.problem && (
                    <p
                      style={{
                        fontSize: "0.85rem",
                        color: "var(--muted)",
                        lineHeight: 1.6,
                      }}
                    >
                      <strong style={{ color: "var(--ink)", fontWeight: 600 }}>
                        Challenge.{" "}
                      </strong>
                      {project.problem}
                    </p>
                  )}
                  {project.solution && (
                    <p
                      style={{
                        fontSize: "0.85rem",
                        color: "var(--muted)",
                        lineHeight: 1.6,
                      }}
                    >
                      <strong style={{ color: "var(--ink)", fontWeight: 600 }}>
                        Architecture.{" "}
                      </strong>
                      {project.solution}
                    </p>
                  )}
                </div>
              </div>

              {/* Tech Pills */}
              <div style={{ display: "flex", flexWrap: "wrap", gap: "0.45rem" }}>
                {project.technologies.slice(0, 6).map((t) => (
                  <span
                    key={t}
                    style={{
                      padding: "4px 11px",
                      borderRadius: "9999px",
                      fontSize: "0.74rem",
                      fontFamily: "'Geist Mono', monospace",
                      background: "var(--glass)",
                      border: "1px solid var(--line)",
                      color: "var(--text-secondary)",
                    }}
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Bottom Full-Width Horizontal Project Rows */}
        <div className="mt-4 flex flex-col gap-4">
          {secondaryProjects.map((project, idx) => (
            <div
              key={project.id}
              data-cursor="READ"
              onClick={() => setSelectedProject(project)}
              className="ref-card group cursor-pointer p-7 sm:px-9 sm:py-7"
              style={
                {
                  "--hue":
                    idx % 2 === 0 ? "var(--accent-2)" : "var(--accent-3)",
                } as React.CSSProperties
              }
            >
              <div className="mesh" aria-hidden="true" />

              <div className="grid grid-cols-1 items-center gap-6 lg:grid-cols-12">
                {/* Left: Status Pill + Title + Category */}
                <div className="lg:col-span-5">
                  <div
                    style={{
                      display: "inline-flex",
                      alignItems: "center",
                      gap: "10px",
                      marginBottom: "0.85rem",
                    }}
                  >
                    <span
                      style={{
                        display: "inline-flex",
                        alignItems: "center",
                        gap: "6px",
                        padding: "3px 10px",
                        borderRadius: "9999px",
                        fontSize: "0.7rem",
                        fontFamily: "'Geist Mono', monospace",
                        background: "var(--glass)",
                        border: "1px solid var(--line)",
                        color: "var(--ink)",
                      }}
                    >
                      <span
                        style={{
                          width: "6px",
                          height: "6px",
                          borderRadius: "9999px",
                          background: "var(--accent-2)",
                        }}
                      />
                      {project.status}
                    </span>
                    <span
                      style={{
                        fontFamily: "'Geist Mono', monospace",
                        fontSize: "0.7rem",
                        letterSpacing: "0.14em",
                        textTransform: "uppercase",
                        color: "var(--muted)",
                      }}
                    >
                      {project.category}
                    </span>
                  </div>

                  <h3
                    style={{
                      fontFamily: "'Instrument Serif', Georgia, serif",
                      fontSize: "clamp(1.65rem, 2.8vw, 2.1rem)",
                      fontWeight: 400,
                      lineHeight: 1.08,
                      color: "var(--ink)",
                      marginBottom: "0.35rem",
                    }}
                  >
                    {project.name}
                  </h3>
                  <p
                    style={{
                      fontFamily: "'Geist Mono', monospace",
                      fontSize: "0.72rem",
                      letterSpacing: "0.14em",
                      textTransform: "uppercase",
                      color: "var(--accent)",
                    }}
                  >
                    {project.tagline}
                  </p>
                </div>

                {/* Middle: Description + Tech Pills */}
                <div className="lg:col-span-6">
                  <p
                    style={{
                      fontSize: "0.9rem",
                      color: "var(--text-secondary)",
                      lineHeight: 1.65,
                      marginBottom: "1rem",
                    }}
                  >
                    {project.description}
                  </p>
                  <div style={{ display: "flex", flexWrap: "wrap", gap: "0.45rem" }}>
                    {project.technologies.map((t) => (
                      <span
                        key={t}
                        style={{
                          padding: "4px 11px",
                          borderRadius: "9999px",
                          fontSize: "0.74rem",
                          fontFamily: "'Geist Mono', monospace",
                          background: "var(--glass)",
                          border: "1px solid var(--line)",
                          color: "var(--text-secondary)",
                        }}
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Right: Circular Arrow Indicator */}
                <div className="flex justify-end lg:col-span-1">
                  <span
                    className="flex h-10 w-10 items-center justify-center rounded-full transition-all duration-300"
                    style={{
                      border: "1px solid var(--line-strong)",
                      color: "var(--ink)",
                    }}
                    aria-hidden="true"
                  >
                    {project.github ? (
                      <ArrowUpRight size={16} />
                    ) : (
                      <ArrowRight size={16} />
                    )}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {selectedProject && (
        <ProjectModal
          project={selectedProject}
          onClose={() => setSelectedProject(null)}
        />
      )}
    </section>
  );
}
