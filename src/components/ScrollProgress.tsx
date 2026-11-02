"use client";

import { useEffect, useRef } from "react";

/**
 * ScrollProgress Component
 * -----------------------------------------------------------------------------
 * Displays a cinematic, glowing scroll-driven progress indicator at the top
 * of the viewport.
 * Complies with Modern Web Guidance (scroll-progress-indicator):
 * - Uses native CSS Scroll-Driven Animations (@supports animation-timeline: scroll())
 * - Progressively enhances with a JS fallback for browsers lacking scroll-timeline
 * - Has aria-hidden="true" to remove purely visual affordances from accessibility trees
 */
export default function ScrollProgress() {
  const barRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Feature detection: Check if native CSS scroll() is supported
    if (typeof window !== "undefined" && typeof CSS !== "undefined") {
      const supportsScrollTimeline = CSS.supports("animation-timeline", "scroll()");
      if (!supportsScrollTimeline && barRef.current) {
        const updateFallback = () => {
          const scrollable = document.documentElement.scrollHeight - window.innerHeight;
          if (scrollable > 0 && barRef.current) {
            const ratio = Math.min(1, Math.max(0, window.scrollY / scrollable));
            barRef.current.style.transform = `scaleX(${ratio})`;
          }
        };

        window.addEventListener("scroll", updateFallback, { passive: true });
        updateFallback();
        return () => window.removeEventListener("scroll", updateFallback);
      }
    }
  }, []);

  return (
    <div
      id="scroll-progress-container"
      aria-hidden="true"
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        height: "3px",
        zIndex: 1000,
        pointerEvents: "none",
        background: "rgba(255, 255, 255, 0.03)",
      }}
    >
      <div
        id="scroll-progress-bar"
        ref={barRef}
        style={{
          width: "100%",
          height: "100%",
          transformOrigin: "0 50%",
          background: "linear-gradient(90deg, #6366f1, #a855f7, #06b6d4)",
          boxShadow: "0 0 12px rgba(168, 85, 247, 0.6), 0 0 24px rgba(6, 182, 212, 0.4)",
        }}
      />
    </div>
  );
}

