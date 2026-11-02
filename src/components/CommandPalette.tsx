"use client";

import { useState, useEffect, useRef } from "react";
import { Search, Terminal, ArrowRight, Sparkles, Mail, FileText, Code2, Cpu, ExternalLink, X } from "lucide-react";
import { soundEngine } from "@/utils/audio";
import { personal } from "@/data/portfolio";

interface CommandItem {
  id: string;
  category: "Navigation" | "Action" | "Projects";
  title: string;
  subtitle?: string;
  icon: any;
  action: () => void;
}

export default function CommandPalette() {
  const [isOpen, setIsOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [selectedIndex, setSelectedIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === "k") {
        e.preventDefault();
        soundEngine.playClick();
        setIsOpen((prev) => !prev);
      } else if (e.key === "Escape" && isOpen) {
        setIsOpen(false);
      }
    };

    const handleCustomOpen = () => {
      soundEngine.playClick();
      setIsOpen(true);
    };

    window.addEventListener("keydown", handleKeyDown);
    window.addEventListener("open-command-palette", handleCustomOpen);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("open-command-palette", handleCustomOpen);
    };
  }, [isOpen]);

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 50);
    } else {
      setQuery("");
      setSelectedIndex(0);
    }
  }, [isOpen]);

  const scrollTo = (id: string) => {
    setIsOpen(false);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  const commands: CommandItem[] = [
    {
      id: "agent-lab",
      category: "Action",
      title: "Launch Interactive Agent Sandbox",
      subtitle: "Run real-time simulated AI agent executions",
      icon: Sparkles,
      action: () => scrollTo("agent-sandbox"),
    },
    {
      id: "nav-projects",
      category: "Navigation",
      title: "View Featured Projects",
      subtitle: "Agentic ERP, Pathology AI, Codebase RAG",
      icon: Code2,
      action: () => scrollTo("projects"),
    },
    {
      id: "nav-experience",
      category: "Navigation",
      title: "Experience & Career History",
      subtitle: "Hexylon Analytics & Bluepixel Technologies",
      icon: Cpu,
      action: () => scrollTo("experience"),
    },
    {
      id: "nav-skills",
      category: "Navigation",
      title: "Technical Skills Matrix",
      subtitle: "PyTorch, LangChain, RAG, FastAPI, Computer Vision",
      icon: Terminal,
      action: () => scrollTo("skills"),
    },
    {
      id: "nav-architecture",
      category: "Navigation",
      title: "AI System Architecture Blueprint",
      subtitle: "Perception, Reasoning, Vector Memory, Execution",
      icon: Terminal,
      action: () => scrollTo("architecture"),
    },
    {
      id: "action-resume",
      category: "Action",
      title: "Download Resume Dossier",
      subtitle: personal.resumeUrl,
      icon: FileText,
      action: () => {
        setIsOpen(false);
        window.open(personal.resumeUrl, "_blank");
      },
    },
    {
      id: "action-email",
      category: "Action",
      title: "Copy Direct Email",
      subtitle: personal.email,
      icon: Mail,
      action: () => {
        navigator.clipboard.writeText(personal.email);
        soundEngine.playSuccess();
        alert("Email copied to clipboard: " + personal.email);
        setIsOpen(false);
      },
    },
    {
      id: "nav-contact",
      category: "Navigation",
      title: "Contact & Inquiries",
      subtitle: "Send a message or schedule a consultation",
      icon: Mail,
      action: () => scrollTo("contact"),
    },
  ];

  const filteredCommands = commands.filter(
    (c) =>
      c.title.toLowerCase().includes(query.toLowerCase()) ||
      c.category.toLowerCase().includes(query.toLowerCase()) ||
      c.subtitle?.toLowerCase().includes(query.toLowerCase())
  );

  const handleSelect = (cmd: CommandItem) => {
    soundEngine.playClick();
    cmd.action();
  };

  if (!isOpen) return null;

  return (
    <div
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 9999,
        display: "flex",
        alignItems: "flex-start",
        justifyContent: "center",
        paddingTop: "14vh",
        background: "rgba(0, 0, 0, 0.75)",
        backdropFilter: "blur(12px)",
        WebkitBackdropFilter: "blur(12px)",
      }}
      onClick={() => setIsOpen(false)}
    >
      <div
        style={{
          width: "100%",
          maxWidth: "600px",
          margin: "0 1rem",
          background: "rgba(13, 15, 24, 0.95)",
          border: "1px solid rgba(255, 255, 255, 0.12)",
          borderRadius: "20px",
          boxShadow: "0 30px 70px -15px rgba(0, 0, 0, 0.9), 0 0 50px -10px rgba(99, 102, 241, 0.25)",
          overflow: "hidden",
        }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Search Input Bar */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "12px",
            padding: "1rem 1.25rem",
            borderBottom: "1px solid rgba(255, 255, 255, 0.08)",
          }}
        >
          <Search size={18} style={{ color: "#a855f7" }} />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setSelectedIndex(0);
            }}
            placeholder="Type a command or search portfolio..."
            style={{
              flex: 1,
              background: "transparent",
              border: "none",
              outline: "none",
              color: "#ffffff",
              fontSize: "1rem",
              fontFamily: "'Inter', sans-serif",
            }}
          />
          <kbd
            style={{
              fontSize: "0.7rem",
              fontFamily: "'JetBrains Mono', monospace",
              padding: "3px 7px",
              borderRadius: "6px",
              background: "rgba(255, 255, 255, 0.08)",
              border: "1px solid rgba(255, 255, 255, 0.12)",
              color: "var(--text-muted)",
            }}
          >
            ESC
          </kbd>
        </div>

        {/* Command List */}
        <div style={{ maxHeight: "360px", overflowY: "auto", padding: "0.5rem" }}>
          {filteredCommands.length === 0 ? (
            <div style={{ padding: "2rem", textAlign: "center", color: "var(--text-muted)", fontSize: "0.875rem" }}>
              No commands matching &quot;{query}&quot;
            </div>
          ) : (
            filteredCommands.map((cmd, i) => {
              const Icon = cmd.icon;
              const isSelected = i === selectedIndex;
              return (
                <div
                  key={cmd.id}
                  onClick={() => handleSelect(cmd)}
                  onMouseEnter={() => setSelectedIndex(i)}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    padding: "0.75rem 1rem",
                    borderRadius: "12px",
                    cursor: "pointer",
                    transition: "all 0.15s ease",
                    background: isSelected ? "rgba(99, 102, 241, 0.15)" : "transparent",
                    border: isSelected ? "1px solid rgba(99, 102, 241, 0.3)" : "1px solid transparent",
                  }}
                >
                  <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                    <div
                      style={{
                        width: "32px",
                        height: "32px",
                        borderRadius: "8px",
                        background: isSelected ? "rgba(168, 85, 247, 0.3)" : "rgba(255, 255, 255, 0.05)",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        color: isSelected ? "#c084fc" : "var(--text-secondary)",
                      }}
                    >
                      <Icon size={16} />
                    </div>
                    <div>
                      <div style={{ fontSize: "0.875rem", fontWeight: 600, color: "#ffffff" }}>
                        {cmd.title}
                      </div>
                      {cmd.subtitle && (
                        <div style={{ fontSize: "0.75rem", color: "var(--text-muted)" }}>
                          {cmd.subtitle}
                        </div>
                      )}
                    </div>
                  </div>
                  <ChevronRight size={14} style={{ color: isSelected ? "#a855f7" : "transparent" }} />
                </div>
              );
            })
          )}
        </div>

        {/* Footer */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            padding: "0.75rem 1.25rem",
            background: "rgba(255, 255, 255, 0.02)",
            borderTop: "1px solid rgba(255, 255, 255, 0.06)",
            fontSize: "0.75rem",
            color: "var(--text-muted)",
          }}
        >
          <span>Use &uarr; &darr; to navigate · &crarr; to select</span>
          <span style={{ fontFamily: "'JetBrains Mono', monospace" }}>Antigravity HUD</span>
        </div>
      </div>
    </div>
  );
}

function ChevronRight({ size, style }: { size: number; style?: any }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={style}>
      <path d="m9 18 6-6-6-6"/>
    </svg>
  );
}
