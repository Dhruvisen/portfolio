"use client";

import { useState, useEffect } from "react";
import { useTheme } from "@/components/ThemeProvider";
import { Sun, Moon, Menu, X } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/BrandIcons";
import { personal } from "@/data/portfolio";

const navLinks = [
  { label: "About", href: "#about" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Skills", href: "#skills" },
  { label: "GitHub", href: "#github" },
];

export default function Navbar() {
  const { theme, toggleTheme } = useTheme();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [active, setActive] = useState("home");

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);

      if (window.scrollY < 200) {
        setActive("home");
        return;
      }

      const sections = [...navLinks.map((l) => l.href.replace("#", "")), "contact"];
      for (const sec of sections.reverse()) {
        const el = document.getElementById(sec);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 140) {
            setActive(sec);
            break;
          }
        }
      }
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleNav = (href: string) => {
    setMenuOpen(false);
    const id = href.replace("#", "");
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  const isLight = theme === "light";

  return (
    <>
      <nav
        aria-label="Primary navigation"
        style={{
          position: "fixed",
          top: "1.1rem",
          left: "50%",
          transform: "translateX(-50%)",
          zIndex: 50,
          width: "min(920px, calc(100vw - 2rem))",
          borderRadius: "9999px",
          padding: "0.42rem 0.5rem 0.42rem 1.25rem",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: "0.75rem",
          transition: "all 0.3s ease",
          background: isLight
            ? "rgba(255, 255, 255, 0.85)"
            : scrolled
            ? "rgba(13, 14, 22, 0.85)"
            : "rgba(15, 16, 26, 0.65)",
          backdropFilter: "blur(18px)",
          WebkitBackdropFilter: "blur(18px)",
          border: isLight
            ? "1px solid rgba(15, 23, 42, 0.08)"
            : "1px solid rgba(255, 255, 255, 0.09)",
          boxShadow: isLight
            ? "0 8px 30px rgba(15, 23, 42, 0.08)"
            : "0 12px 40px rgba(0, 0, 0, 0.45)",
        }}
      >
        {/* Left: Brand */}
        <button
          onClick={() => handleNav("#home")}
          style={{
            fontFamily: "'Instrument Serif', Georgia, serif",
            fontWeight: 400,
            fontSize: "1.35rem",
            letterSpacing: "-0.02em",
            color: "var(--ink)",
            background: "none",
            border: "none",
            cursor: "pointer",
            display: "inline-flex",
            alignItems: "center",
            padding: 0,
            flexShrink: 0,
          }}
        >
          <span>Dhruvi</span>
          <span style={{ color: "#a78bfa", fontStyle: "italic" }}>.</span>
        </button>

        {/* Center: Nav Links (Desktop) */}
        <div
          className="hidden md:flex"
          style={{
            display: "flex",
            alignItems: "center",
            gap: "0.2rem",
          }}
        >
          {navLinks.map((link) => {
            const id = link.href.replace("#", "");
            const isActive = active === id;
            return (
              <button
                key={link.href}
                onClick={() => handleNav(link.href)}
                style={{
                  background: isActive
                    ? isLight
                      ? "rgba(99, 102, 241, 0.12)"
                      : "rgba(139, 92, 246, 0.18)"
                    : "transparent",
                  border: "none",
                  cursor: "pointer",
                  padding: "0.38rem 0.8rem",
                  borderRadius: "9999px",
                  fontSize: "0.82rem",
                  fontWeight: isActive ? 600 : 500,
                  color: isActive
                    ? isLight
                      ? "#4f46e5"
                      : "#f5f3ff"
                    : "var(--text-secondary)",
                  transition: "color 0.2s ease, background 0.2s ease",
                  whiteSpace: "nowrap",
                }}
                onMouseEnter={(e) => {
                  if (!isActive) {
                    e.currentTarget.style.color = "var(--text-primary)";
                    e.currentTarget.style.background = isLight
                      ? "rgba(15, 23, 42, 0.05)"
                      : "rgba(255, 255, 255, 0.05)";
                  }
                }}
                onMouseLeave={(e) => {
                  if (!isActive) {
                    e.currentTarget.style.color = "var(--text-secondary)";
                    e.currentTarget.style.background = "transparent";
                  }
                }}
              >
                {link.label}
              </button>
            );
          })}
        </div>

        {/* Right: Theme Toggle + White Pill CTA + Mobile Hamburger */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "0.45rem",
            flexShrink: 0,
          }}
        >
          <button
            onClick={toggleTheme}
            aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              width: "34px",
              height: "34px",
              borderRadius: "9999px",
              background: "transparent",
              border: "none",
              color: "var(--text-secondary)",
              cursor: "pointer",
              transition: "color 0.2s ease, background 0.2s ease",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.color = "var(--text-primary)";
              e.currentTarget.style.background = isLight
                ? "rgba(15, 23, 42, 0.06)"
                : "rgba(255, 255, 255, 0.07)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.color = "var(--text-secondary)";
              e.currentTarget.style.background = "transparent";
            }}
          >
            {theme === "dark" ? <Sun size={15} /> : <Moon size={15} />}
          </button>

          <button
            onClick={() => handleNav("#contact")}
            className="hidden sm:inline-flex"
            style={{
              alignItems: "center",
              justifyContent: "center",
              padding: "0.48rem 1.05rem",
              borderRadius: "9999px",
              background: isLight ? "#0f172a" : "#ffffff",
              color: isLight ? "#ffffff" : "#0a0b0f",
              border: "none",
              fontSize: "0.8rem",
              fontWeight: 600,
              cursor: "pointer",
              transition: "transform 0.2s ease, opacity 0.2s ease",
              whiteSpace: "nowrap",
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
            Get in touch
          </button>

          {/* Mobile menu toggle */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
            className="flex md:hidden items-center justify-center"
            style={{
              width: "34px",
              height: "34px",
              borderRadius: "9999px",
              background: isLight
                ? "rgba(15, 23, 42, 0.06)"
                : "rgba(255, 255, 255, 0.06)",
              border: "none",
              color: "var(--text-primary)",
              cursor: "pointer",
            }}
          >
            {menuOpen ? <X size={16} /> : <Menu size={16} />}
          </button>
        </div>
      </nav>

      {/* Mobile Dropdown Drawer */}
      {menuOpen && (
        <div
          className="md:hidden"
          style={{
            position: "fixed",
            top: "5.1rem",
            left: "1rem",
            right: "1rem",
            zIndex: 49,
            borderRadius: "20px",
            padding: "1rem 1.25rem 1.25rem",
            background: isLight
              ? "rgba(255, 255, 255, 0.96)"
              : "rgba(13, 14, 22, 0.96)",
            backdropFilter: "blur(20px)",
            WebkitBackdropFilter: "blur(20px)",
            border: isLight
              ? "1px solid rgba(15, 23, 42, 0.08)"
              : "1px solid rgba(255, 255, 255, 0.1)",
            boxShadow: "0 20px 50px rgba(0, 0, 0, 0.6)",
          }}
        >
          <div style={{ display: "flex", flexDirection: "column", gap: "0.25rem" }}>
            {navLinks.map((link) => {
              const isActive = active === link.href.replace("#", "");
              return (
                <button
                  key={link.href}
                  onClick={() => handleNav(link.href)}
                  style={{
                    display: "block",
                    width: "100%",
                    textAlign: "left",
                    padding: "0.75rem 0.85rem",
                    borderRadius: "12px",
                    background: isActive ? "rgba(139, 92, 246, 0.14)" : "transparent",
                    border: "none",
                    color: isActive ? "#e9d5ff" : "var(--text-secondary)",
                    fontSize: "0.95rem",
                    fontWeight: 500,
                    cursor: "pointer",
                  }}
                >
                  {link.label}
                </button>
              );
            })}
            <button
              onClick={() => handleNav("#contact")}
              style={{
                marginTop: "0.5rem",
                width: "100%",
                padding: "0.75rem 1rem",
                borderRadius: "9999px",
                background: isLight ? "#0f172a" : "#ffffff",
                color: isLight ? "#ffffff" : "#0a0b0f",
                border: "none",
                fontSize: "0.9rem",
                fontWeight: 600,
                cursor: "pointer",
              }}
            >
              Get in touch
            </button>
          </div>
          <div style={{ display: "flex", gap: "0.75rem", marginTop: "1rem" }}>
            <a
              href={personal.github}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-secondary"
              style={{ flex: 1, justifyContent: "center" }}
            >
              <GithubIcon size={15} /> GitHub
            </a>
            <a
              href={personal.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary"
              style={{ flex: 1, justifyContent: "center" }}
            >
              <LinkedinIcon size={15} /> LinkedIn
            </a>
          </div>
        </div>
      )}
    </>
  );
}
