"use client";
import { ExternalLink, Calendar } from "lucide-react";
import { GithubIcon } from "@/components/BrandIcons";
import { githubRepos } from "@/data/portfolio";
import { personal } from "@/data/portfolio";

const langColors: Record<string, string> = {
  Python: "#3572A5",
  "Jupyter Notebook": "#DA5B0B",
  TypeScript: "#2b7489",
  JavaScript: "#f1e05a",
};

function timeAgo(dateStr: string): string {
  const d = new Date(dateStr);
  const now = new Date();
  const diff = Math.floor((now.getTime() - d.getTime()) / 1000 / 60 / 60 / 24);
  if (diff === 0) return "today";
  if (diff < 30) return `${diff}d ago`;
  if (diff < 365) return `${Math.floor(diff / 30)}mo ago`;
  return `${Math.floor(diff / 365)}y ago`;
}

export default function GitHubSection() {
  return (
    <section id="github" className="section-padding">
      <div className="container-width">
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
              <span style={{ color: "var(--accent)" }}>(05)</span> GitHub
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
              Open Source{" "}
              <em className="gradient-text">Work</em>.
            </h2>
            <p style={{ fontSize: "0.95rem", color: "var(--muted)", marginTop: "0.65rem" }}>
              Curated repositories from{" "}
              <a
                href={personal.github}
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  color: "var(--accent)",
                  fontFamily: "'Geist Mono', monospace",
                }}
              >
                @Dhruvisen
              </a>
            </p>
          </div>
          <a
            href={personal.github}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-secondary"
          >
            <GithubIcon size={14} />
            View all repositories
            <ExternalLink size={11} />
          </a>
        </div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))",
            gap: "1rem",
          }}
        >
          {githubRepos.map((repo, idx) => (
            <a
              key={repo.name}
              href={repo.url}
              target="_blank"
              rel="noopener noreferrer"
              className="ref-card reveal-on-scroll p-6"
              style={{
                "--hue": idx % 2 === 0 ? "var(--accent)" : "var(--accent-2)",
                display: "flex",
                flexDirection: "column",
                gap: "0.75rem",
                textDecoration: "none",
              } as React.CSSProperties}
            >
              <div className="mesh" aria-hidden="true" />
              {/* Repo name */}
              <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: "0.5rem" }}>
                <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                  <GithubIcon size={14} style={{ color: "var(--text-muted)", flexShrink: 0 }} />
                  <span
                    style={{
                      fontSize: "0.9rem",
                      fontWeight: 600,
                      color: "var(--accent-primary)",
                      fontFamily: "'Geist Mono', monospace",
                    }}
                  >
                    {repo.name}
                  </span>
                </div>
                <ExternalLink size={13} style={{ color: "var(--text-muted)", flexShrink: 0, marginTop: "2px" }} />
              </div>

              {/* Description */}
              <p
                style={{
                  fontSize: "0.83rem",
                  color: "var(--text-secondary)",
                  lineHeight: 1.6,
                  flex: 1,
                }}
              >
                {repo.description || "No description provided."}
              </p>

              {/* Meta */}
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "1rem",
                  paddingTop: "0.5rem",
                  borderTop: "1px solid var(--border-card)",
                }}
              >
                {repo.language && (
                  <div style={{ display: "flex", alignItems: "center", gap: "5px" }}>
                    <div
                      style={{
                        width: "10px",
                        height: "10px",
                        borderRadius: "50%",
                        background:
                          langColors[repo.language] ?? "var(--accent-primary)",
                      }}
                    />
                    <span
                      style={{
                        fontSize: "0.75rem",
                        color: "var(--text-muted)",
                      }}
                    >
                      {repo.language}
                    </span>
                  </div>
                )}
                <div style={{ display: "flex", alignItems: "center", gap: "4px", marginLeft: "auto" }}>
                  <Calendar size={11} style={{ color: "var(--text-muted)" }} />
                  <span style={{ fontSize: "0.72rem", color: "var(--text-muted)", fontFamily: "'Geist Mono', monospace" }}>
                    {timeAgo(repo.updatedAt)}
                  </span>
                </div>
              </div>
            </a>
          ))}
        </div>

        {/* GitHub contribution note */}
        <div
          className="ref-card reveal-on-scroll mt-8 p-6"
          style={{
            "--hue": "var(--accent-2)",
            display: "flex",
            alignItems: "center",
            gap: "1rem",
            flexWrap: "wrap",
          } as React.CSSProperties}
        >
          <div className="mesh" aria-hidden="true" />
          <div
            style={{
              width: "36px",
              height: "36px",
              borderRadius: "10px",
              background: "rgba(99,102,241,0.1)",
              border: "1px solid rgba(99,102,241,0.2)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              flexShrink: 0,
            }}
          >
            <GithubIcon size={16} style={{ color: "var(--accent-primary)" }} />
          </div>
          <div>
            <p style={{ fontSize: "0.875rem", fontWeight: 600, color: "var(--text-primary)", marginBottom: "2px" }}>
              Most production work is in private repositories
            </p>
            <p style={{ fontSize: "0.8rem", color: "var(--text-muted)" }}>
              The Agentic ERP platform and enterprise AI systems at Hexylon Analytics are proprietary. 
              The repositories above represent personal open-source projects and explorations.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
