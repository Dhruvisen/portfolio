"use client";

import { useState, useEffect, useRef } from "react";
import { Play, RotateCcw, CheckCircle2, ChevronRight, Sparkles, Terminal, Activity, Layers, Cpu, Database, Eye } from "lucide-react";
import { soundEngine } from "@/utils/audio";

interface PipelineStep {
  id: string;
  name: string;
  type: "intent" | "tool" | "ocr" | "llm" | "db" | "gate";
  duration: number;
  status: "idle" | "running" | "completed";
  detail: string;
  dataSnippet?: Record<string, any>;
}

interface PipelineScenario {
  id: string;
  badge: string;
  title: string;
  description: string;
  systemPrompt: string;
  model: string;
  metrics: { latency: string; accuracy: string; toolsUsed: number };
  steps: PipelineStep[];
  finalOutput: Record<string, any>;
}

const scenarios: PipelineScenario[] = [
  {
    id: "erp-agent",
    badge: "Hexylon Analytics · Production",
    title: "Agentic ERP Purchase & Inward Agent",
    description:
      "Autonomous agent workflow that parses incoming purchase orders, validates inventory levels via MySQL, runs OCR on vendor invoices, and resolves automated gatekeeper approvals.",
    systemPrompt:
      "You are the Enterprise Purchase Agent. Evaluate PO requisition #PO-8821, query warehouse inventory, parse attached invoice PDF with OCR, and execute approval routing.",
    model: "Agentic Loop + Tool-Calling LLM",
    metrics: { latency: "480ms", accuracy: "99.4%", toolsUsed: 4 },
    steps: [
      {
        id: "step-1",
        name: "Intent & Entity Extraction",
        type: "intent",
        duration: 90,
        status: "idle",
        detail: "Extracted intent: CREATE_AND_VALIDATE_PO. Vendor: 'Apex Metals Ltd'. Item: 'Cold-Rolled Steel 400T'.",
        dataSnippet: { intent: "PURCHASE_ORDER_CREATE", vendor_id: "VN-9042", threshold_usd: 45000 },
      },
      {
        id: "step-2",
        name: "MySQL Inventory & Supplier Credibility Check",
        type: "db",
        duration: 110,
        status: "idle",
        detail: "Executed query: `SELECT current_stock, safety_limit, lead_time_days FROM erp_inventory WHERE sku='STL-400T'`.",
        dataSnippet: { sku: "STL-400T", current_stock: 120, safety_limit: 500, stock_deficit: 380, vendor_rating: 4.9 },
      },
      {
        id: "step-3",
        name: "Tesseract OCR & Document Invoice Parse",
        type: "ocr",
        duration: 150,
        status: "idle",
        detail: "Extracted invoice #INV-7729 from PDF buffer. Matched quote unit price $112.50 vs contract $112.50 (0% delta).",
        dataSnippet: { invoice_no: "INV-7729", vat_verified: true, items_parsed: 1, unit_rate: 112.5 },
      },
      {
        id: "step-4",
        name: "Autonomous Approval Gatekeeper & ERP Dispatch",
        type: "gate",
        duration: 130,
        status: "idle",
        detail: "Requisition meets Tier-1 auto-sign criteria (< $50k limit & deficit verified). Generated PO #94821 and dispatched webhook.",
        dataSnippet: { status: "APPROVED", po_number: "PO-94821", notified: ["procurement@hexylon.com", "finance@hexylon.com"] },
      },
    ],
    finalOutput: {
      status: "SUCCESS",
      po_number: "PO-94821",
      supplier: "Apex Metals Ltd",
      total_amount_usd: 42750.0,
      approval_path: "AUTONOMOUS_POLICY_TIER_1",
      execution_time: "480ms",
      audit_hash: "0x7f4e912bc04a",
    },
  },
  {
    id: "pathology-gemini",
    badge: "Bluepixel Technologies · Clinical AI",
    title: "Pathology Diagnostic Report AI Extractor",
    description:
      "End-to-end medical document analysis using Gemini-1.5-Flash to extract clinical biomarkers, match reference intervals, and flag out-of-range anomalies.",
    systemPrompt:
      "Extract clinical lab parameters, units, values, and biological reference intervals. Flag any out-of-range pathological indicators.",
    model: "Gemini-1.5-Flash + NLTK Domain Rules",
    metrics: { latency: "340ms", accuracy: "99.8%", toolsUsed: 3 },
    steps: [
      {
        id: "step-1",
        name: "PDF Multi-page Layout Decomposition",
        type: "ocr",
        duration: 80,
        status: "idle",
        detail: "Pre-processed scanned pathology report. Normalized contrast and identified complete blood count (CBC) panel coordinates.",
        dataSnippet: { pages: 2, resolution_dpi: 300, table_detected: true },
      },
      {
        id: "step-2",
        name: "Gemini-1.5-Flash Zero-Shot Parameter Extraction",
        type: "llm",
        duration: 140,
        status: "idle",
        detail: "Parsed 14 clinical markers including Hemoglobin, Platelet Count, WBC, and Absolute Neutrophil Count.",
        dataSnippet: { markers_extracted: 14, confidence_avg: 0.998, ambiguities: 0 },
      },
      {
        id: "step-3",
        name: "Biological Reference Range Boundary Comparator",
        type: "tool",
        duration: 120,
        status: "idle",
        detail: "Compared values against age/gender norms. Flagged: White Blood Cell count (14.8 x 10^9/L) is elevated above ceiling (11.0).",
        dataSnippet: { marker: "WBC", measured: 14.8, interval: "4.5 - 11.0", condition: "LEUKOCYTOSIS_SUSPECTED" },
      },
    ],
    finalOutput: {
      patient_id: "ANON-9918",
      test_type: "Comprehensive Hematology Panel",
      findings: [
        { parameter: "Hemoglobin", value: "14.2 g/dL", status: "NORMAL", range: "13.0 - 17.0" },
        { parameter: "WBC", value: "14.8 x 10^9/L", status: "ELEVATED_FLAG", range: "4.5 - 11.0" },
        { parameter: "Platelets", value: "245 x 10^9/L", status: "NORMAL", range: "150 - 450" },
      ],
      clinical_flag: "Elevated leukocyte count requires secondary physician review.",
      confidence_score: 0.998,
    },
  },
  {
    id: "rag-codebase",
    badge: "Open Source · Semantic Search",
    title: "Self-Reflective Codebase RAG Pipeline",
    description:
      "Enterprise codebase intelligence engine featuring hybrid dense vector embeddings (Qdrant) + BM25 keyword matching with cross-encoder re-ranking.",
    systemPrompt:
      "Answer developer architectural queries with precise AST citations and cryptographic token proofs.",
    model: "Qdrant + FastEmbed + Cross-Encoder",
    metrics: { latency: "210ms", accuracy: "98.9%", toolsUsed: 3 },
    steps: [
      {
        id: "step-1",
        name: "Query Expansion & Semantic Tokenization",
        type: "intent",
        duration: 50,
        status: "idle",
        detail: "Deconstructed query 'How are JWT tokens rotated during user impersonation?' into AST query tokens and contextual aliases.",
        dataSnippet: { expanded_terms: ["jwt_rotate", "impersonation_guard", "token_refresh_hook"] },
      },
      {
        id: "step-2",
        name: "Hybrid Dense (Qdrant) + BM25 Lexical Retrieval",
        type: "db",
        duration: 80,
        status: "idle",
        detail: "Retrieved top-25 candidate code chunks across 140,000 LOC repository using reciprocal rank fusion (RRF).",
        dataSnippet: { qdrant_matches: 15, bm25_matches: 10, fusion_rrf_top_k: 25 },
      },
      {
        id: "step-3",
        name: "Cross-Encoder Re-Ranking & Hallucination Guard",
        type: "llm",
        duration: 80,
        status: "idle",
        detail: "Narrowed candidates down to 3 high-relevance blocks in `auth/security.py` and verified grounding against AST references.",
        dataSnippet: { precision_score: 0.991, source_file: "src/auth/session_manager.py#L142-L188" },
      },
    ],
    finalOutput: {
      query: "How are JWT tokens rotated during user impersonation?",
      citation: "src/auth/session_manager.py#L142-L188",
      summary:
        "Impersonation issues a scoped child claims token with `act` (actor) claim and 15-minute expiration, invalidated immediately upon admin termination.",
      retrieval_method: "Dense Vector (Cosine) + BM25 with BGE Re-ranker",
      rerank_score: 0.989,
    },
  },
];

export default function AgentSandbox() {
  const [selectedScenarioId, setSelectedScenarioId] = useState<string>("erp-agent");
  const [isRunning, setIsRunning] = useState<boolean>(false);
  const [activeStepIndex, setActiveStepIndex] = useState<number>(-1);
  const [completedSteps, setCompletedSteps] = useState<string[]>([]);
  const [isCompleted, setIsCompleted] = useState<boolean>(false);
  const [activeTab, setActiveTab] = useState<"visual" | "logs" | "json">("visual");
  const [selectedInspectStep, setSelectedInspectStep] = useState<PipelineStep | null>(null);

  const scenario = scenarios.find((s) => s.id === selectedScenarioId) || scenarios[0];
  const terminalRef = useRef<HTMLDivElement>(null);

  const handleSelectScenario = (id: string) => {
    soundEngine.playClick();
    setSelectedScenarioId(id);
    resetPipeline();
  };

  const resetPipeline = () => {
    setIsRunning(false);
    setActiveStepIndex(-1);
    setCompletedSteps([]);
    setIsCompleted(false);
    setSelectedInspectStep(null);
  };

  const runPipeline = async () => {
    if (isRunning) return;
    soundEngine.playClick();
    resetPipeline();
    setIsRunning(true);

    for (let i = 0; i < scenario.steps.length; i++) {
      setActiveStepIndex(i);
      soundEngine.playClick();
      await new Promise((r) => setTimeout(r, scenario.steps[i].duration * 6));
      setCompletedSteps((prev) => [...prev, scenario.steps[i].id]);
    }

    setIsRunning(false);
    setIsCompleted(true);
    soundEngine.playSuccess();
  };

  useEffect(() => {
    if (terminalRef.current) {
      terminalRef.current.scrollTop = terminalRef.current.scrollHeight;
    }
  }, [activeStepIndex, completedSteps]);

  return (
    <section id="agent-sandbox" className="section-padding" style={{ position: "relative" }}>
      <div className="container-width">
        {/* Header with Scrolltide Editorial Typography */}
        <div className="reveal-on-scroll" style={{ textAlign: "center", marginBottom: "2.5rem" }}>
          <div
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "8px",
              padding: "4px 14px",
              borderRadius: "100px",
              background: "rgba(168, 85, 247, 0.08)",
              border: "1px solid rgba(168, 85, 247, 0.25)",
              marginBottom: "1rem",
            }}
          >
            <Sparkles size={13} style={{ color: "#c084fc" }} />
            <span
              style={{
                fontFamily: "'JetBrains Mono', monospace",
                fontSize: "0.75rem",
                fontWeight: 600,
                letterSpacing: "0.08em",
                color: "#c084fc",
                textTransform: "uppercase",
              }}
            >
              Interactive Execution Lab
            </span>
          </div>

          <h2
            style={{
              fontSize: "clamp(2rem, 4vw, 3rem)",
              fontWeight: 800,
              letterSpacing: "-0.03em",
              lineHeight: 1.15,
            }}
          >
            Experience Autonomous Agents{" "}
            <span
              style={{
                background: "linear-gradient(135deg, #a855f7 0%, #38bdf8 50%, #4ade80 100%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
              }}
            >
              in Real-Time
            </span>
          </h2>
          <p
            style={{
              maxWidth: "640px",
              margin: "0.875rem auto 0",
              fontSize: "0.95rem",
              color: "var(--text-secondary)",
              lineHeight: 1.6,
            }}
          >
            Step into the neural orchestration layer. Select an AI workflow below and trigger live execution to watch tool calls, OCR extraction, and multi-tier reasoning run in simulated real-time.
          </p>
        </div>

        {/* Scenario Switcher Tabs */}
        <div
          className="reveal-on-scroll"
          style={{
            display: "flex",
            justifyContent: "center",
            gap: "0.75rem",
            flexWrap: "wrap",
            marginBottom: "2rem",
          }}
        >
          {scenarios.map((sc) => {
            const isSelected = sc.id === scenario.id;
            return (
              <button
                key={sc.id}
                onClick={() => handleSelectScenario(sc.id)}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "10px",
                  padding: "0.625rem 1.25rem",
                  borderRadius: "14px",
                  fontSize: "0.875rem",
                  fontWeight: 600,
                  cursor: "pointer",
                  transition: "all 0.25s ease",
                  background: isSelected
                    ? "linear-gradient(135deg, rgba(168, 85, 247, 0.2), rgba(56, 189, 248, 0.15))"
                    : "rgba(255, 255, 255, 0.03)",
                  border: isSelected
                    ? "1px solid rgba(168, 85, 247, 0.5)"
                    : "1px solid rgba(255, 255, 255, 0.08)",
                  color: isSelected ? "#ffffff" : "var(--text-secondary)",
                  boxShadow: isSelected
                    ? "0 8px 24px -6px rgba(168, 85, 247, 0.35)"
                    : "none",
                }}
              >
                <div
                  style={{
                    width: "8px",
                    height: "8px",
                    borderRadius: "50%",
                    background: isSelected ? "#38bdf8" : "rgba(255, 255, 255, 0.2)",
                    boxShadow: isSelected ? "0 0 8px #38bdf8" : "none",
                  }}
                />
                <span>{sc.title}</span>
              </button>
            );
          })}
        </div>

        {/* Main Terminal & Execution Sandbox Card */}
        <div
          className="reveal-on-scroll"
          style={{
            background: "rgba(10, 12, 18, 0.85)",
            backdropFilter: "blur(20px)",
            WebkitBackdropFilter: "blur(20px)",
            border: "1px solid rgba(255, 255, 255, 0.1)",
            borderRadius: "24px",
            overflow: "hidden",
            boxShadow: "0 25px 60px -15px rgba(0, 0, 0, 0.8), 0 0 40px -10px rgba(168, 85, 247, 0.15)",
          }}
        >
          {/* Top Control Telemetry Bar */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              padding: "1rem 1.5rem",
              background: "rgba(255, 255, 255, 0.02)",
              borderBottom: "1px solid rgba(255, 255, 255, 0.06)",
              flexWrap: "wrap",
              gap: "1rem",
            }}
          >
            {/* Window Pills */}
            <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
              <div style={{ width: "11px", height: "11px", borderRadius: "50%", background: "#ef4444" }} />
              <div style={{ width: "11px", height: "11px", borderRadius: "50%", background: "#f59e0b" }} />
              <div style={{ width: "11px", height: "11px", borderRadius: "50%", background: "#10b981" }} />
              <span
                style={{
                  marginLeft: "8px",
                  fontFamily: "'JetBrains Mono', monospace",
                  fontSize: "0.75rem",
                  color: "var(--text-muted)",
                }}
              >
                orchestration-sandbox v2.6 // {scenario.id}
              </span>
            </div>

            {/* Telemetry Metrics */}
            <div style={{ display: "flex", alignItems: "center", gap: "1.25rem", flexWrap: "wrap" }}>
              <div style={{ display: "flex", alignItems: "center", gap: "6px" }}>
                <Activity size={13} style={{ color: "#38bdf8" }} />
                <span style={{ fontSize: "0.75rem", fontFamily: "'JetBrains Mono', monospace", color: "var(--text-muted)" }}>
                  Latency: <span style={{ color: "var(--text-primary)", fontWeight: 600 }}>{scenario.metrics.latency}</span>
                </span>
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: "6px" }}>
                <Cpu size={13} style={{ color: "#a855f7" }} />
                <span style={{ fontSize: "0.75rem", fontFamily: "'JetBrains Mono', monospace", color: "var(--text-muted)" }}>
                  Accuracy: <span style={{ color: "var(--text-primary)", fontWeight: 600 }}>{scenario.metrics.accuracy}</span>
                </span>
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: "6px" }}>
                <Layers size={13} style={{ color: "#4ade80" }} />
                <span style={{ fontSize: "0.75rem", fontFamily: "'JetBrains Mono', monospace", color: "var(--text-muted)" }}>
                  Tools: <span style={{ color: "var(--text-primary)", fontWeight: 600 }}>{scenario.metrics.toolsUsed}</span>
                </span>
              </div>
            </div>

            {/* Action Buttons */}
            <div style={{ display: "flex", alignItems: "center", gap: "0.625rem" }}>
              <button
                onClick={resetPipeline}
                disabled={isRunning}
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "6px",
                  padding: "0.45rem 0.875rem",
                  borderRadius: "10px",
                  background: "rgba(255, 255, 255, 0.05)",
                  border: "1px solid rgba(255, 255, 255, 0.1)",
                  color: "var(--text-secondary)",
                  fontSize: "0.8rem",
                  fontWeight: 500,
                  cursor: isRunning ? "not-allowed" : "pointer",
                }}
              >
                <RotateCcw size={13} />
                <span>Reset</span>
              </button>

              <button
                onClick={runPipeline}
                disabled={isRunning}
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "8px",
                  padding: "0.45rem 1.15rem",
                  borderRadius: "10px",
                  background: isRunning
                    ? "rgba(168, 85, 247, 0.4)"
                    : "linear-gradient(135deg, #a855f7 0%, #6366f1 100%)",
                  border: "1px solid rgba(168, 85, 247, 0.6)",
                  color: "#ffffff",
                  fontSize: "0.85rem",
                  fontWeight: 600,
                  cursor: isRunning ? "wait" : "pointer",
                  boxShadow: "0 0 20px rgba(168, 85, 247, 0.4)",
                  transition: "all 0.2s ease",
                }}
              >
                {isRunning ? (
                  <>
                    <div
                      style={{
                        width: "12px",
                        height: "12px",
                        borderRadius: "50%",
                        border: "2px solid #fff",
                        borderTopColor: "transparent",
                        animation: "spin 0.8s linear infinite",
                      }}
                    />
                    <span>Executing Pipeline...</span>
                  </>
                ) : (
                  <>
                    <Play size={13} fill="currentColor" />
                    <span>Run Pipeline</span>
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Sandbox Body: Split Visual Graph & Terminal Feed */}
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))",
              gap: 0,
              borderBottom: "1px solid rgba(255, 255, 255, 0.06)",
            }}
          >
            {/* Left Column: Visual Step Pipeline */}
            <div
              style={{
                padding: "1.75rem",
                borderRight: "1px solid rgba(255, 255, 255, 0.06)",
                display: "flex",
                flexDirection: "column",
                gap: "1rem",
              }}
            >
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <span
                  style={{
                    fontFamily: "'JetBrains Mono', monospace",
                    fontSize: "0.75rem",
                    color: "var(--text-muted)",
                    textTransform: "uppercase",
                    letterSpacing: "0.08em",
                  }}
                >
                  Execution Graph
                </span>
                <span
                  style={{
                    fontFamily: "'JetBrains Mono', monospace",
                    fontSize: "0.7rem",
                    padding: "2px 8px",
                    borderRadius: "100px",
                    background: isRunning ? "rgba(56, 189, 248, 0.15)" : isCompleted ? "rgba(74, 222, 128, 0.15)" : "rgba(255, 255, 255, 0.05)",
                    color: isRunning ? "#38bdf8" : isCompleted ? "#4ade80" : "var(--text-muted)",
                  }}
                >
                  {isRunning ? "● PROCESSING" : isCompleted ? "✓ COMPLETE" : "READY"}
                </span>
              </div>

              {/* Steps List */}
              <div style={{ display: "flex", flexDirection: "column", gap: "0.75rem" }}>
                {scenario.steps.map((step, idx) => {
                  const isActive = activeStepIndex === idx && isRunning;
                  const isDone = completedSteps.includes(step.id);
                  const isSelectedForInspect = selectedInspectStep?.id === step.id;

                  return (
                    <div
                      key={step.id}
                      onClick={() => setSelectedInspectStep(step)}
                      style={{
                        padding: "1rem",
                        borderRadius: "14px",
                        background: isActive
                          ? "rgba(168, 85, 247, 0.12)"
                          : isDone
                          ? "rgba(34, 197, 94, 0.06)"
                          : "rgba(255, 255, 255, 0.02)",
                        border: isActive
                          ? "1px solid rgba(168, 85, 247, 0.5)"
                          : isDone
                          ? "1px solid rgba(34, 197, 94, 0.3)"
                          : "1px solid rgba(255, 255, 255, 0.05)",
                        cursor: "pointer",
                        transition: "all 0.25s ease",
                        display: "flex",
                        alignItems: "flex-start",
                        gap: "12px",
                        position: "relative",
                      }}
                    >
                      {/* Step Indicator */}
                      <div
                        style={{
                          width: "28px",
                          height: "28px",
                          borderRadius: "8px",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          fontSize: "0.75rem",
                          fontWeight: 700,
                          fontFamily: "'JetBrains Mono', monospace",
                          background: isDone
                            ? "#10b981"
                            : isActive
                            ? "#a855f7"
                            : "rgba(255, 255, 255, 0.08)",
                          color: isDone || isActive ? "#ffffff" : "var(--text-muted)",
                          boxShadow: isActive
                            ? "0 0 14px rgba(168, 85, 247, 0.8)"
                            : "none",
                          flexShrink: 0,
                          marginTop: "2px",
                        }}
                      >
                        {isDone ? <CheckCircle2 size={15} /> : `0${idx + 1}`}
                      </div>

                      {/* Content */}
                      <div style={{ flex: 1, minWidth: 0 }}>
                        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: "8px" }}>
                          <h4
                            style={{
                              fontSize: "0.875rem",
                              fontWeight: 600,
                              color: isDone || isActive ? "var(--text-primary)" : "var(--text-secondary)",
                              whiteSpace: "nowrap",
                              overflow: "hidden",
                              textOverflow: "ellipsis",
                            }}
                          >
                            {step.name}
                          </h4>
                          <span
                            style={{
                              fontFamily: "'JetBrains Mono', monospace",
                              fontSize: "0.7rem",
                              color: "var(--text-muted)",
                              flexShrink: 0,
                            }}
                          >
                            {step.duration}ms
                          </span>
                        </div>
                        <p
                          style={{
                            fontSize: "0.8rem",
                            color: "var(--text-secondary)",
                            marginTop: "4px",
                            lineHeight: 1.45,
                          }}
                        >
                          {step.detail}
                        </p>

                        {/* Interactive Inspect Pill */}
                        {step.dataSnippet && (
                          <div
                            style={{
                              display: "inline-flex",
                              alignItems: "center",
                              gap: "4px",
                              marginTop: "6px",
                              fontSize: "0.7rem",
                              fontFamily: "'JetBrains Mono', monospace",
                              color: "#38bdf8",
                            }}
                          >
                            <Eye size={11} />
                            <span>Click to inspect payload</span>
                          </div>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Right Column: Terminal Stream & Live Payload Viewer */}
            <div
              style={{
                padding: "1.75rem",
                display: "flex",
                flexDirection: "column",
                background: "rgba(0, 0, 0, 0.35)",
              }}
            >
              {/* Tab Selector */}
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  marginBottom: "1rem",
                }}
              >
                <div style={{ display: "flex", gap: "8px" }}>
                  <button
                    onClick={() => setActiveTab("visual")}
                    style={{
                      fontFamily: "'JetBrains Mono', monospace",
                      fontSize: "0.75rem",
                      padding: "4px 10px",
                      borderRadius: "6px",
                      background: activeTab === "visual" ? "rgba(255, 255, 255, 0.1)" : "transparent",
                      border: "none",
                      color: activeTab === "visual" ? "#fff" : "var(--text-muted)",
                      cursor: "pointer",
                    }}
                  >
                    Console Log
                  </button>
                  <button
                    onClick={() => setActiveTab("json")}
                    style={{
                      fontFamily: "'JetBrains Mono', monospace",
                      fontSize: "0.75rem",
                      padding: "4px 10px",
                      borderRadius: "6px",
                      background: activeTab === "json" ? "rgba(255, 255, 255, 0.1)" : "transparent",
                      border: "none",
                      color: activeTab === "json" ? "#fff" : "var(--text-muted)",
                      cursor: "pointer",
                    }}
                  >
                    Output JSON
                  </button>
                </div>
                <span
                  style={{
                    fontFamily: "'JetBrains Mono', monospace",
                    fontSize: "0.7rem",
                    color: "var(--text-muted)",
                  }}
                >
                  STREAM: STDOUT / UTF-8
                </span>
              </div>

              {/* Terminal Screen */}
              <div
                ref={terminalRef}
                style={{
                  flex: 1,
                  minHeight: "280px",
                  maxHeight: "380px",
                  overflowY: "auto",
                  padding: "1rem",
                  background: "rgba(7, 8, 12, 0.9)",
                  border: "1px solid rgba(255, 255, 255, 0.05)",
                  borderRadius: "12px",
                  fontFamily: "'JetBrains Mono', monospace",
                  fontSize: "0.78rem",
                  lineHeight: 1.6,
                }}
              >
                {activeTab === "visual" ? (
                  <>
                    <div style={{ color: "var(--text-muted)", marginBottom: "0.5rem" }}>
                      [INIT] Initialized Agent Loop with Model: <span style={{ color: "#38bdf8" }}>{scenario.model}</span>
                    </div>
                    <div style={{ color: "var(--text-muted)", marginBottom: "0.75rem" }}>
                      [SYSTEM_PROMPT] &quot;{scenario.systemPrompt}&quot;
                    </div>

                    {scenario.steps.map((step, idx) => {
                      if (activeStepIndex < idx && !completedSteps.includes(step.id)) return null;

                      const isCurrent = activeStepIndex === idx && isRunning;
                      return (
                        <div key={step.id} style={{ marginBottom: "0.75rem" }}>
                          <span style={{ color: isCurrent ? "#f59e0b" : "#10b981", fontWeight: 600 }}>
                            {isCurrent ? "⏳ [RUNNING]" : "✓ [COMPLETE]"}
                          </span>{" "}
                          <span style={{ color: "#a855f7" }}>[{step.type.toUpperCase()}]</span>{" "}
                          <span style={{ color: "#f1f5f9" }}>{step.name}</span>
                          <div style={{ color: "var(--text-secondary)", paddingLeft: "1.25rem", marginTop: "2px" }}>
                            {step.detail}
                          </div>
                          {step.dataSnippet && (
                            <pre
                              style={{
                                background: "rgba(255, 255, 255, 0.03)",
                                padding: "6px 10px",
                                borderRadius: "6px",
                                marginTop: "4px",
                                marginLeft: "1.25rem",
                                color: "#38bdf8",
                                fontSize: "0.72rem",
                                overflowX: "auto",
                              }}
                            >
                              {JSON.stringify(step.dataSnippet, null, 2)}
                            </pre>
                          )}
                        </div>
                      );
                    })}

                    {isCompleted && (
                      <div
                        style={{
                          marginTop: "1rem",
                          padding: "0.75rem",
                          borderRadius: "8px",
                          background: "rgba(16, 185, 129, 0.1)",
                          border: "1px solid rgba(16, 185, 129, 0.3)",
                          color: "#4ade80",
                        }}
                      >
                        ✓ [PIPELINE SUCCESS] All orchestrations resolved with 0 violations.
                      </div>
                    )}
                  </>
                ) : (
                  <pre
                    style={{
                      color: "#4ade80",
                      fontSize: "0.75rem",
                      whiteSpace: "pre-wrap",
                    }}
                  >
                    {JSON.stringify(scenario.finalOutput, null, 2)}
                  </pre>
                )}
              </div>
            </div>
          </div>

          {/* Footer Callout */}
          <div
            style={{
              padding: "0.875rem 1.5rem",
              background: "rgba(255, 255, 255, 0.015)",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              fontSize: "0.8rem",
              color: "var(--text-muted)",
              flexWrap: "wrap",
              gap: "0.75rem",
            }}
          >
            <span>
              Production architecture deployed at <strong>{scenario.badge}</strong>
            </span>
            <span style={{ fontFamily: "'JetBrains Mono', monospace", color: "#a855f7" }}>
              Ready for enterprise integration
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}

