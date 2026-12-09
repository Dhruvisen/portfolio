"use client";

import { useEffect, useRef, useState } from "react";

/**
 * CustomCursor Component
 * -----------------------------------------------------------------------------
 * Renders a smooth, hardware-accelerated custom cursor with:
 * - Precision inner dot
 * - Smooth-lerped outer ring with subtle indigo/violet glow
 * - Interactive expansion on links, buttons, cards, and form controls
 * Automatically disabled on touch devices and when prefers-reduced-motion is set.
 */
export default function CustomCursor() {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const glowRef = useRef<HTMLDivElement>(null);
  const [enabled, setEnabled] = useState(false);
  const [hovering, setHovering] = useState(false);
  const [cursorLabel, setCursorLabel] = useState<string | null>(null);
  const [clicking, setClicking] = useState(false);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const isTouch = window.matchMedia("(pointer: coarse)").matches;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (isTouch || reducedMotion) return;

    setEnabled(true);
    document.documentElement.classList.add("has-custom-cursor");

    let mouseX = -100;
    let mouseY = -100;
    let ringX = -100;
    let ringY = -100;
    let rafId = 0;

    const onMouseMove = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      setVisible(true);

      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0)`;
      }
      if (glowRef.current) {
        glowRef.current.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0)`;
      }

      const target = e.target as HTMLElement | null;
      const cursorEl = target?.closest("[data-cursor]") as HTMLElement | null;
      setCursorLabel(cursorEl?.getAttribute("data-cursor") || null);

      const isInteractive = Boolean(
        cursorEl ||
          target?.closest(
            'a, button, [role="button"], input, textarea, select, .glass-card, .ref-card, .tech-badge'
          )
      );
      setHovering(isInteractive);
    };

    const onMouseDown = () => setClicking(true);
    const onMouseUp = () => setClicking(false);
    const onMouseLeave = () => setVisible(false);
    const onMouseEnter = () => setVisible(true);

    const animate = () => {
      ringX += (mouseX - ringX) * 0.16;
      ringY += (mouseY - ringY) * 0.16;
      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${ringX}px, ${ringY}px, 0)`;
      }
      rafId = requestAnimationFrame(animate);
    };

    window.addEventListener("mousemove", onMouseMove, { passive: true });
    window.addEventListener("mousedown", onMouseDown);
    window.addEventListener("mouseup", onMouseUp);
    document.addEventListener("mouseleave", onMouseLeave);
    document.addEventListener("mouseenter", onMouseEnter);
    rafId = requestAnimationFrame(animate);

    return () => {
      document.documentElement.classList.remove("has-custom-cursor");
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("mousedown", onMouseDown);
      window.removeEventListener("mouseup", onMouseUp);
      document.removeEventListener("mouseleave", onMouseLeave);
      document.removeEventListener("mouseenter", onMouseEnter);
      cancelAnimationFrame(rafId);
    };
  }, []);

  if (!enabled) return null;

  return (
    <>
      {/* Ambient cursor spotlight */}
      <div
        ref={glowRef}
        aria-hidden="true"
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          width: "170px",
          height: "170px",
          marginLeft: "-85px",
          marginTop: "-85px",
          borderRadius: "50%",
          background:
            "radial-gradient(circle, rgba(139, 92, 246, 0.08) 0%, rgba(99, 102, 241, 0.03) 45%, transparent 70%)",
          pointerEvents: "none",
          zIndex: 9997,
          opacity: visible ? 1 : 0,
          transition: "opacity 0.25s ease",
          willChange: "transform",
        }}
      />

      {/* Smooth trailing ring */}
      <div
        ref={ringRef}
        aria-hidden="true"
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          width: cursorLabel ? "52px" : hovering ? "34px" : "24px",
          height: cursorLabel ? "52px" : hovering ? "34px" : "24px",
          marginLeft: cursorLabel ? "-26px" : hovering ? "-17px" : "-12px",
          marginTop: cursorLabel ? "-26px" : hovering ? "-17px" : "-12px",
          borderRadius: "50%",
          border: cursorLabel
            ? "1px solid rgba(255, 255, 255, 0.35)"
            : hovering
            ? "1.5px solid rgba(192, 132, 252, 0.85)"
            : "1px solid rgba(124, 155, 255, 0.45)",
          background: cursorLabel
            ? "rgba(13, 17, 27, 0.65)"
            : hovering
            ? "rgba(192, 132, 252, 0.08)"
            : "transparent",
          backdropFilter: cursorLabel ? "blur(6px)" : "none",
          boxShadow: hovering
            ? "0 0 14px rgba(192, 132, 252, 0.25)"
            : "0 0 8px rgba(124, 155, 255, 0.12)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          pointerEvents: "none",
          zIndex: 9998,
          opacity: visible ? (clicking ? 0.65 : 1) : 0,
          scale: clicking ? "0.78" : "1",
          transition:
            "width 0.2s ease, height 0.2s ease, margin 0.2s ease, border-color 0.2s ease, background 0.2s ease, opacity 0.2s ease, scale 0.15s ease",
          willChange: "transform",
        }}
      >
        {cursorLabel && (
          <span
            style={{
              fontFamily: "'Geist Mono', monospace",
              fontSize: "0.62rem",
              letterSpacing: "0.14em",
              color: "#eef1f8",
              fontWeight: 500,
            }}
          >
            {cursorLabel}
          </span>
        )}
      </div>

      {/* Precision center dot */}
      <div
        ref={dotRef}
        aria-hidden="true"
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          width: hovering ? "5px" : "6px",
          height: hovering ? "5px" : "6px",
          marginLeft: hovering ? "-2.5px" : "-3px",
          marginTop: hovering ? "-2.5px" : "-3px",
          borderRadius: "50%",
          background: "#c084fc",
          boxShadow: "0 0 10px rgba(192, 132, 252, 0.9)",
          pointerEvents: "none",
          zIndex: 9999,
          opacity: visible && !cursorLabel ? 1 : 0,
          transition: "width 0.15s ease, height 0.15s ease, opacity 0.2s ease",
          willChange: "transform",
        }}
      />
    </>
  );
}
