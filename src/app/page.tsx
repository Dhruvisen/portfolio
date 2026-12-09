"use client";

import dynamic from "next/dynamic";
import LoadingScreen from "@/components/3d/LoadingScreen";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Experience from "@/components/Experience";
import Projects from "@/components/Projects";
import Skills from "@/components/Skills";
import Education from "@/components/Education";
import GitHubSection from "@/components/GitHubSection";
import Contact from "@/components/Contact";

const ScrollController = dynamic(() => import("@/components/3d/ScrollController"), {
  ssr: false,
});

export default function Home() {
  return (
    <>
      {/* 3D Loading Screen */}
      <LoadingScreen />

      {/* Fixed Ambient Backdrop across all scrolled sections (matching divyanshshukla.dev) */}
      <div
        aria-hidden="true"
        style={{
          position: "fixed",
          inset: 0,
          zIndex: 0,
          pointerEvents: "none",
          overflow: "hidden",
        }}
      >
        {/* Top-right soft accent orb */}
        <div
          style={{
            position: "absolute",
            top: "-10%",
            right: "-10%",
            height: "80vh",
            width: "80vh",
            borderRadius: "9999px",
            background: "rgba(124, 155, 255, 0.14)",
            filter: "blur(120px)",
          }}
        />
        {/* Bottom-left soft violet orb */}
        <div
          style={{
            position: "absolute",
            bottom: "-20%",
            left: "10%",
            height: "60vh",
            width: "60vh",
            borderRadius: "9999px",
            background: "rgba(192, 132, 252, 0.1)",
            filter: "blur(120px)",
          }}
        />
        {/* Subtle masked dot-grid */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            opacity: 0.4,
            backgroundImage:
              "radial-gradient(var(--line-strong) 1px, transparent 1px)",
            backgroundSize: "26px 26px",
            maskImage:
              "radial-gradient(60% 60% at 70% 45%, #000, transparent 75%)",
            WebkitMaskImage:
              "radial-gradient(60% 60% at 70% 45%, #000, transparent 75%)",
          }}
        />
      </div>

      {/* GSAP 3D Scroll Transition Controller */}
      <ScrollController />

      {/* Main Content Sections */}
      <div style={{ position: "relative", zIndex: 2 }}>
        <Hero />
        <About />
        <Experience />
        <Projects />
        <Skills />
        <Education />
        <GitHubSection />
        <Contact />
      </div>
    </>
  );
}
