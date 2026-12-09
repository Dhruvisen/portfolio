"use client";

/**
 * Hero Component
 * -----------------------------------------------------------------------------
 * Displays the main introduction hero section for Dhruvi Senjaliya.
 * Features an interactive 3D Neural Network background (NeuralNetwork3D) made of
 * glowing nodes & connecting lines that rotate and respond to mouse movement,
 * streaming typewriter tagline effect, and black & white portrait.
 */

import { useState, useEffect } from "react";
import dynamic from "next/dynamic";
import { Download, Mail, ArrowRight, MapPin, Briefcase } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/BrandIcons";
import { personal } from "@/data/portfolio";

const NeuralNetwork3D = dynamic(() => import("@/components/3d/NeuralNetwork3D"), {
  ssr: false,
});

export default function Hero() {
  const [displayedTagline, setDisplayedTagline] = useState("");
  const [isTypingComplete, setIsTypingComplete] = useState(false);

  // Streaming typewriter animation effect for the tagline
  useEffect(() => {
    const fullText = personal.tagline;
    let charIndex = 0;

    const timer = setInterval(() => {
      if (charIndex <= fullText.length) {
        setDisplayedTagline(fullText.slice(0, charIndex));
        charIndex++;
      } else {
        setIsTypingComplete(true);
        clearInterval(timer);
      }
    }, 28);

    return () => clearInterval(timer);
  }, []);

  return (
    <section
      id="home"
      style={{
        position: "relative",
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        overflow: "hidden",
        paddingTop: "var(--nav-height)",
      }}
    >
      {/* Hero-scoped 3D Purple Neural Constellation */}
      <NeuralNetwork3D />

      <div className="container-width" style={{ position: "relative", zIndex: 2, width: "100%" }}>
        <div style={{ maxWidth: "760px" }}>
            {/* Status Eyebrow (no pill box — matches reference) */}
            <p
              style={{
                display: "flex",
                alignItems: "center",
                gap: "12px",
                marginBottom: "1.75rem",
                fontFamily: "'Geist Mono', monospace",
                fontSize: "0.75rem",
                letterSpacing: "0.2em",
                textTransform: "uppercase",
                color: "var(--muted)",
              }}
            >
              <span
                style={{
                  width: "8px",
                  height: "8px",
                  borderRadius: "9999px",
                  background: "var(--accent-3)",
                  boxShadow: "0 0 10px rgba(94, 234, 212, 0.7)",
                  flexShrink: 0,
                }}
              />
              <span>Open to opportunities</span>
            </p>

            {/* Name */}
            <h1
              style={{
                fontFamily: "'Instrument Serif', Georgia, serif",
                fontSize: "clamp(3.6rem, 9vw, 8.2rem)",
                fontWeight: 400,
                letterSpacing: "-0.03em",
                lineHeight: 0.9,
                marginBottom: "1.35rem",
              }}
            >
              <span style={{ color: "var(--ink)" }}>Dhruvi </span>
              <span className="gradient-text">Senjaliya</span>
            </h1>

            {/* Eyebrow Subtitle (Geist Mono uppercase) */}
            <div
              style={{
                fontSize: "0.75rem",
                fontWeight: 500,
                letterSpacing: "0.2em",
                textTransform: "uppercase",
                color: "var(--accent)",
                fontFamily: "'Geist Mono', monospace",
                marginBottom: "0.85rem",
                display: "flex",
                alignItems: "center",
                gap: "8px",
                flexWrap: "wrap",
              }}
            >
              <span>{personal.title}</span>
              <span style={{ color: "var(--muted)" }}>·</span>
              <span>LLMs · RAG · Agentic AI</span>
            </div>

            {/* Streaming Typewriter Tagline (Instrument Serif statement) */}
            <p
              style={{
                fontFamily: "'Instrument Serif', Georgia, serif",
                fontSize: "clamp(1.75rem, 3vw, 2.35rem)",
                fontWeight: 400,
                color: "var(--ink)",
                lineHeight: 1.12,
                letterSpacing: "-0.015em",
                maxWidth: "680px",
                marginBottom: "1.35rem",
                minHeight: "3.5rem",
              }}
            >
              {displayedTagline}
              <span
                style={{
                  display: "inline-block",
                  width: "2px",
                  height: "1em",
                  backgroundColor: "var(--accent-primary)",
                  marginLeft: "4px",
                  verticalAlign: "middle",
                  animation: isTypingComplete
                    ? "blink 1.2s infinite"
                    : "none",
                  opacity: isTypingComplete ? 0.5 : 1,
                }}
              />
            </p>

            {/* Meta Details */}
            <div
              style={{
                display: "flex",
                flexWrap: "wrap",
                gap: "1rem",
                marginBottom: "2.25rem",
              }}
            >
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "6px",
                  fontSize: "0.85rem",
                  color: "var(--text-muted)",
                }}
              >
                <Briefcase size={14} style={{ color: "var(--accent-primary)" }} />
                <span>Hexylon Analytics, Ahmedabad</span>
              </div>
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "6px",
                  fontSize: "0.85rem",
                  color: "var(--text-muted)",
                }}
              >
                <MapPin size={14} style={{ color: "var(--accent-primary)" }} />
                <span>{personal.location}</span>
              </div>
            </div>

            {/* Call to Action Buttons (White primary pill + frosted pill + clean text links) */}
            <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: "0.85rem 1.25rem" }}>
              <button
                onClick={() => {
                  const el = document.getElementById("projects");
                  el?.scrollIntoView({ behavior: "smooth" });
                }}
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "8px",
                  padding: "0.82rem 1.5rem",
                  borderRadius: "9999px",
                  background: "var(--ink)",
                  color: "var(--bg)",
                  border: "none",
                  fontSize: "0.875rem",
                  fontWeight: 500,
                  cursor: "pointer",
                  transition: "transform 0.2s ease, opacity 0.2s ease",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = "translateY(-1px)";
                  e.currentTarget.style.opacity = "0.92";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = "translateY(0)";
                  e.currentTarget.style.opacity = "1";
                }}
              >
                <span>View selected work</span>
                <span aria-hidden="true">↓</span>
              </button>

              <a
                href={personal.resumeUrl}
                download
                id="hero-resume-cta"
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "8px",
                  padding: "0.82rem 1.5rem",
                  borderRadius: "9999px",
                  background: "var(--glass)",
                  border: "1px solid var(--line)",
                  backdropFilter: "blur(16px)",
                  color: "var(--ink)",
                  fontSize: "0.875rem",
                  fontWeight: 500,
                  transition: "border-color 0.2s ease, background 0.2s ease",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.borderColor = "var(--line-strong)";
                  e.currentTarget.style.background = "var(--glass-strong)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.borderColor = "var(--line)";
                  e.currentTarget.style.background = "var(--glass)";
                }}
              >
                <Download size={14} />
                <span>Resume</span>
              </a>

              <a
                href={personal.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                id="hero-linkedin-cta"
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "5px",
                  fontSize: "0.85rem",
                  color: "var(--muted)",
                  transition: "color 0.2s ease",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.color = "var(--ink)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.color = "var(--muted)";
                }}
              >
                <span>LinkedIn</span>
                <span aria-hidden="true">↗</span>
              </a>

              <a
                href={personal.github}
                target="_blank"
                rel="noopener noreferrer"
                id="hero-github-cta"
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "5px",
                  fontSize: "0.85rem",
                  color: "var(--muted)",
                  transition: "color 0.2s ease",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.color = "var(--ink)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.color = "var(--muted)";
                }}
              >
                <span>GitHub</span>
                <span aria-hidden="true">↗</span>
              </a>

              <button
                onClick={() => {
                  const el = document.getElementById("contact");
                  el?.scrollIntoView({ behavior: "smooth" });
                }}
                id="hero-contact-cta"
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "5px",
                  background: "none",
                  border: "none",
                  padding: 0,
                  fontSize: "0.85rem",
                  color: "var(--muted)",
                  cursor: "pointer",
                  transition: "color 0.2s ease",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.color = "var(--ink)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.color = "var(--muted)";
                }}
              >
                <span>Contact</span>
                <ArrowRight size={13} />
              </button>
            </div>
        </div>

        {/* 4-Column Frosted Glass Stat Card (3D Neural Network glows behind it) */}
        <div
          className="hero-stats-grid"
          style={{
            marginTop: "3rem",
            display: "grid",
            gridTemplateColumns: "repeat(2, 1fr)",
            borderRadius: "18px",
            background: "var(--glass)",
            backdropFilter: "blur(16px)",
            WebkitBackdropFilter: "blur(16px)",
            border: "1px solid var(--line)",
            boxShadow: "var(--glow-card)",
            overflow: "hidden",
          }}
        >
          {[
            {
              value: "2+",
              label: "years building AI, ML & automation systems",
            },
            {
              value: "6+",
              label: "production & open-source AI systems built",
            },
            {
              value: "4",
              label: "core domains: Agents, RAG, NLP & Vision",
            },
            {
              value: "2x",
              label: "national hackathon finalist (SIH & SSIP)",
            },
          ].map((stat, idx) => (
            <div
              key={stat.label}
              className="hero-stat-cell"
              style={{
                padding: "1.5rem 1.75rem",
                borderRight:
                  idx % 2 === 0 ? "1px solid var(--line)" : "none",
                borderBottom:
                  idx < 2 ? "1px solid var(--line)" : "none",
              }}
            >
              <div
                style={{
                  fontFamily: "'Instrument Serif', Georgia, serif",
                  fontSize: "clamp(1.85rem, 3vw, 2.5rem)",
                  fontWeight: 400,
                  color: "var(--ink)",
                  lineHeight: 1.05,
                  marginBottom: "0.45rem",
                }}
              >
                {stat.value}
              </div>
              <div
                style={{
                  fontSize: "0.82rem",
                  color: "var(--text-muted)",
                  lineHeight: 1.45,
                }}
              >
                {stat.label}
              </div>
            </div>
          ))}
        </div>

        {/* Subtle Monospace Tech Strip */}
        <div
          style={{
            marginTop: "1.25rem",
            display: "flex",
            flexWrap: "wrap",
            alignItems: "center",
            gap: "0.6rem 1rem",
            fontFamily: "'Geist Mono', monospace",
            fontSize: "0.72rem",
            color: "var(--text-muted)",
            opacity: 0.85,
          }}
        >
          {[
            "Python",
            "LangChain",
            "LlamaIndex",
            "RAG",
            "FastAPI",
            "Django",
            "Qdrant",
            "ChromaDB",
            "PostgreSQL",
            "MySQL",
            "Playwright",
            "Tesseract OCR",
          ].map((tech) => (
            <span key={tech} style={{ display: "inline-flex", alignItems: "center", gap: "0.5rem" }}>
              <span style={{ color: "var(--accent-primary)" }}>•</span>
              <span>{tech}</span>
            </span>
          ))}
        </div>
      </div>

      <style jsx>{`
        @keyframes blink {
          0%, 100% { opacity: 1; }
          50% { opacity: 0; }
        }
        @media (min-width: 768px) {
          .hero-stats-grid {
            grid-template-columns: repeat(4, 1fr) !important;
          }
          .hero-stat-cell {
            border-bottom: none !important;
            border-right: 1px solid var(--line) !important;
          }
          .hero-stat-cell:last-child {
            border-right: none !important;
          }
        }
      `}</style>
    </section>
  );
}
