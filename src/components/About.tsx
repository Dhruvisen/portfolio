"use client";

import { Brain, Cpu, Database, Code2, Workflow } from "lucide-react";

const pillars = [
  {
    icon: Brain,
    label: "Generative AI & LLMs",
    desc: "Building systems with large language models, RAG pipelines, and fine-tuned models for domain-specific tasks.",
  },
  {
    icon: Workflow,
    label: "Agentic AI Systems",
    desc: "Designing multi-agent orchestration — agents that reason, use tools, and complete complex enterprise workflows.",
  },
  {
    icon: Code2,
    label: "Backend Engineering",
    desc: "Production API systems with FastAPI and Django, connecting AI capabilities to real-world applications.",
  },
  {
    icon: Database,
    label: "Data & Vector Stores",
    desc: "Working with SQL databases, Redis, and vector databases (Qdrant, ChromaDB, pgvector) for grounded AI retrieval.",
  },
  {
    icon: Cpu,
    label: "NLP & Computer Vision",
    desc: "Applied NLP with NLTK and transformers, computer vision with OpenCV, OCR with Tesseract, and face recognition.",
  },
];

export default function About() {
  return (
    <section id="about" className="section-padding">
      <div className="container-width">
        <div
          className="ref-card p-8 sm:p-12"
          style={{ "--hue": "var(--accent)" } as React.CSSProperties}
        >
          <div className="mesh" aria-hidden="true" />

          {/* Header */}
          <div style={{ marginBottom: "2rem" }}>
            <span className="section-tag">About</span>
            <h2
              style={{
                fontFamily: "'Instrument Serif', Georgia, serif",
                fontSize: "clamp(2.25rem, 4.5vw, 3.5rem)",
                fontWeight: 400,
                lineHeight: 1.02,
                color: "var(--ink)",
              }}
            >
              I build AI systems that{" "}
              <em className="gradient-text">work in production</em>
            </h2>
          </div>

          {/* Bio text */}
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              gap: "1.25rem",
              marginBottom: "2.5rem",
              maxWidth: "820px",
            }}
          >
            <p className="prose-bio">
              I&apos;m an AI/ML Developer with hands-on experience building complete intelligent systems —
              not just model experiments. At{" "}
              <strong style={{ color: "var(--ink)" }}>Hexylon Analytics</strong>, I design and
              integrate multi-agent architectures into enterprise ERP workflows: orchestrating specialized
              agents that handle HR queries, purchase order creation, OCR-based document processing, and
              browser automation — all powered by LLMs.
            </p>
            <p className="prose-bio">
              My work spans the full AI stack:{" "}
              <strong style={{ color: "var(--ink)" }}>RAG pipelines</strong> with vector databases,{" "}
              <strong style={{ color: "var(--ink)" }}>LLM fine-tuning</strong> for domain tasks,{" "}
              <strong style={{ color: "var(--ink)" }}>agentic orchestration</strong>, and production backends with FastAPI and Django. I care about building systems
              that are reliable, maintainable, and useful in real-world environments.
            </p>
            <p className="prose-bio">
              I&apos;ve also worked on NLP text processing with NLTK, computer vision with OpenCV, face recognition for
              attendance systems, and speech AI — integrating and fine-tuning TTS models like Orpheus and Veena.
            </p>
          </div>

          {/* Unified Pillars Strip inside the single background card */}
          <div
            className="grid grid-cols-1 gap-6 border-t pt-7 md:grid-cols-2 lg:grid-cols-5"
            style={{ borderColor: "var(--line)" }}
          >
            {pillars.map((p) => (
              <div key={p.label} style={{ display: "flex", flexDirection: "column", gap: "0.6rem" }}>
                <div
                  style={{
                    width: "36px",
                    height: "36px",
                    borderRadius: "10px",
                    background: "rgba(124, 155, 255, 0.1)",
                    border: "1px solid rgba(124, 155, 255, 0.22)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  <p.icon size={17} style={{ color: "var(--accent)" }} />
                </div>
                <h3
                  style={{
                    fontFamily: "'Geist', system-ui, sans-serif",
                    fontSize: "0.92rem",
                    fontWeight: 600,
                    color: "var(--ink)",
                  }}
                >
                  {p.label}
                </h3>
                <p style={{ fontSize: "0.8rem", lineHeight: 1.55, color: "var(--muted)" }}>
                  {p.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
