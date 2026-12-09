"use client";

import { Mail, Download, ArrowUp } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/BrandIcons";
import { personal } from "@/data/portfolio";

export default function Footer() {
  const year = new Date().getFullYear();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer
      style={{
        position: "relative",
        zIndex: 2,
        borderTop: "1px solid var(--line)",
        background: "var(--bg-glass)",
        backdropFilter: "blur(16px)",
        WebkitBackdropFilter: "blur(16px)",
      }}
    >
      <div
        className="container-width"
        style={{
          padding: "1.75rem 1.5rem",
        }}
      >
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            alignItems: "center",
            justifyContent: "space-between",
            gap: "1rem",
          }}
        >
          {/* Left: Brand + role */}
          <div
            style={{
              display: "flex",
              alignItems: "baseline",
              gap: "0.85rem",
              flexWrap: "wrap",
            }}
          >
            <span
              style={{
                fontFamily: "'Instrument Serif', Georgia, serif",
                fontSize: "1.35rem",
                color: "var(--ink)",
              }}
            >
              {personal.name}
              <span style={{ color: "var(--accent-2)", fontStyle: "italic" }}>
                .
              </span>
            </span>
            <span
              style={{
                fontFamily: "'Geist Mono', monospace",
                fontSize: "0.75rem",
                color: "var(--muted)",
              }}
            >
              {personal.title} · {personal.location}
            </span>
          </div>

          {/* Center: Minimal Pill Links */}
          <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
            {[
              {
                href: personal.github,
                label: "GitHub",
                icon: GithubIcon,
                external: true,
              },
              {
                href: personal.linkedin,
                label: "LinkedIn",
                icon: LinkedinIcon,
                external: true,
              },
              {
                href: `mailto:${personal.email}`,
                label: "Email",
                icon: Mail,
                external: false,
              },
              {
                href: personal.resumeUrl,
                label: "Resume",
                icon: Download,
                external: false,
                download: true,
              },
            ].map((item) => (
              <a
                key={item.label}
                href={item.href}
                target={item.external ? "_blank" : undefined}
                rel={item.external ? "noopener noreferrer" : undefined}
                download={item.download}
                aria-label={item.label}
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  width: "34px",
                  height: "34px",
                  borderRadius: "9999px",
                  background: "var(--glass)",
                  border: "1px solid var(--line)",
                  color: "var(--muted)",
                  transition: "color 0.2s ease, border-color 0.2s ease",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.color = "var(--ink)";
                  e.currentTarget.style.borderColor = "var(--line-strong)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.color = "var(--muted)";
                  e.currentTarget.style.borderColor = "var(--line)";
                }}
              >
                <item.icon size={15} />
              </a>
            ))}
          </div>

          {/* Right: Copyright + Back to top */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "1rem",
              fontFamily: "'Geist Mono', monospace",
              fontSize: "0.74rem",
              color: "var(--muted)",
            }}
          >
            <span>
              © {year} {personal.name}
            </span>
            <button
              onClick={scrollToTop}
              aria-label="Back to top"
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "4px",
                background: "none",
                border: "none",
                color: "var(--ink)",
                fontFamily: "'Geist Mono', monospace",
                fontSize: "0.74rem",
                cursor: "pointer",
                padding: 0,
              }}
            >
              <span>Top</span>
              <ArrowUp size={13} style={{ color: "var(--accent)" }} />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
