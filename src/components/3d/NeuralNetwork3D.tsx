"use client";

/**
 * NeuralNetwork3D Component
 * -----------------------------------------------------------------------------
 * Global fixed 3D particle-cloud neural constellation across all sections.
 * Features:
 * - Continuous 360° 3D rotation
 * - Real-time GLSL vertex-shader cursor repulsion & glow boost on hover
 * - Compact geodesic lattice with dense purple/violet stardust clusters
 */

import { useRef, useMemo, useState, useEffect } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";

const vertexShader = `
  attribute float aSize;
  attribute float aAlpha;
  uniform vec2 uMouse;
  uniform float uAspect;
  uniform float uTime;
  varying vec3 vColor;
  varying float vAlpha;

  void main() {
    vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
    vec4 clipPos = projectionMatrix * mvPosition;
    vec2 ndc = clipPos.xy / max(clipPos.w, 0.0001);

    // Aspect-corrected screen-space distance to cursor
    vec2 diff = ndc - uMouse;
    diff.x *= uAspect;
    float dist = length(diff);

    // Smooth radial repulsion + bright highlight around cursor
    float radius = 0.42;
    float influence = smoothstep(radius, 0.0, dist);
    vec2 dir = dist > 0.0001 ? normalize(diff) : vec2(0.0, 1.0);

    mvPosition.xy += dir * influence * 0.95;
    mvPosition.z += influence * 0.45;

    vColor = mix(color, vec3(0.96, 0.92, 1.0), influence * 0.85);
    vAlpha = aAlpha * (1.0 + influence * 1.45);
    float boostedSize = aSize * (1.0 + influence * 1.25);

    gl_PointSize = boostedSize * (305.0 / -mvPosition.z);
    gl_Position = projectionMatrix * mvPosition;
  }
`;

const fragmentShader = `
  varying vec3 vColor;
  varying float vAlpha;

  void main() {
    float d = length(gl_PointCoord - vec2(0.5));
    if (d > 0.5) discard;
    float strength = smoothstep(0.5, 0.02, d);
    strength = pow(strength, 2.4);
    gl_FragColor = vec4(vColor, min(1.0, strength * vAlpha));
  }
`;

function ParticleConstellation({
  containerRef,
}: {
  containerRef: React.RefObject<HTMLDivElement | null>;
}) {
  const outerRef = useRef<THREE.Group>(null);
  const innerRef = useRef<THREE.Group>(null);
  const shaderRef = useRef<THREE.ShaderMaterial>(null);
  const mouseRef = useRef({ x: -10, y: -10 });
  const smoothMouseRef = useRef({ x: -10, y: -10 });
  const { size } = useThree();
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 768);
    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  const uniforms = useMemo(
    () => ({
      uMouse: { value: new THREE.Vector2(-10, -10) },
      uAspect: { value: 1.6 },
      uTime: { value: 0 },
    }),
    []
  );

  const { geometry } = useMemo(() => {
    const hubCount = isMobile ? 14 : 20;
    const baseRadius = isMobile ? 2.9 : 4.2;
    const hubs: Array<[number, number, number]> = [];
    const goldenAngle = Math.PI * (3 - Math.sqrt(5));

    for (let i = 0; i < hubCount; i++) {
      const yNorm = 1 - (i / (hubCount - 1)) * 2;
      const rAtY = Math.sqrt(Math.max(0, 1 - yNorm * yNorm));
      const theta = goldenAngle * i;
      const jitter = 0.84 + Math.random() * 0.32;
      hubs.push([
        Math.cos(theta) * rAtY * baseRadius * jitter,
        yNorm * baseRadius * jitter * 0.9,
        Math.sin(theta) * rAtY * baseRadius * jitter,
      ]);
    }

    const posList: number[] = [];
    const colList: number[] = [];
    const sizeList: number[] = [];
    const alphaList: number[] = [];

    const palette = [
      new THREE.Color("#a855f7"), // Electric purple
      new THREE.Color("#9333ea"), // Deep royal purple
      new THREE.Color("#c084fc"), // Soft lavender
      new THREE.Color("#8b5cf6"), // Violet
      new THREE.Color("#7c3aed"), // Deep violet
      new THREE.Color("#a78bfa"), // Muted lavender
    ];

    const addParticle = (
      x: number,
      y: number,
      z: number,
      pSize: number,
      alpha: number,
      brightIndex = -1
    ) => {
      posList.push(x, y, z);
      const c =
        brightIndex >= 0
          ? palette[brightIndex]
          : palette[Math.floor(Math.random() * palette.length)];
      colList.push(c.r, c.g, c.b);
      sizeList.push(pSize);
      alphaList.push(alpha);
    };

    const hubParticles = isMobile ? 180 : 320;
    for (let i = 0; i < hubs.length; i++) {
      const [hx, hy, hz] = hubs[i];
      for (let p = 0; p < hubParticles; p++) {
        const u = Math.random();
        const r = Math.pow(u, 1.9) * (isMobile ? 0.65 : 0.92);
        const theta = Math.random() * Math.PI * 2;
        const phi = Math.acos(2 * Math.random() - 1);
        const px = hx + r * Math.sin(phi) * Math.cos(theta);
        const py = hy + r * Math.sin(phi) * Math.sin(theta);
        const pz = hz + r * Math.cos(phi);

        const isInner = u < 0.28;
        const pSize = isInner
          ? 0.08 + Math.random() * 0.06
          : 0.055 + Math.random() * 0.07;
        const alpha = isInner
          ? 0.55 + Math.random() * 0.25
          : 0.34 + Math.random() * 0.34;
        addParticle(px, py, pz, pSize, alpha, isInner ? 2 : -1);
      }
    }

    const edgeSet = new Set<string>();
    const edges: Array<[number, number]> = [];
    const kNeighbors = isMobile ? 3 : 4;

    for (let i = 0; i < hubs.length; i++) {
      const dists: Array<{ j: number; d: number }> = [];
      for (let j = 0; j < hubs.length; j++) {
        if (i === j) continue;
        const dx = hubs[i][0] - hubs[j][0];
        const dy = hubs[i][1] - hubs[j][1];
        const dz = hubs[i][2] - hubs[j][2];
        dists.push({ j, d: Math.sqrt(dx * dx + dy * dy + dz * dz) });
      }
      dists.sort((a, b) => a.d - b.d);

      for (let k = 0; k < kNeighbors && k < dists.length; k++) {
        const j = dists[k].j;
        const key = i < j ? `${i}-${j}` : `${j}-${i}`;
        if (!edgeSet.has(key)) {
          edgeSet.add(key);
          edges.push([i, j]);
        }
      }
    }

    const edgeParticles = isMobile ? 170 : 290;
    for (const [i, j] of edges) {
      const [x1, y1, z1] = hubs[i];
      const [x2, y2, z2] = hubs[j];
      const dx = x2 - x1;
      const dy = y2 - y1;
      const dz = z2 - z1;

      for (let p = 0; p < edgeParticles; p++) {
        const t = Math.random();
        const spread =
          (0.1 + Math.sin(t * Math.PI) * 0.25) * Math.pow(Math.random(), 1.25);
        const angle = Math.random() * Math.PI * 2;
        const px = x1 + dx * t + Math.cos(angle) * spread;
        const py = y1 + dy * t + Math.sin(angle) * spread;
        const pz = z1 + dz * t + (Math.random() - 0.5) * spread;

        const pSize = 0.055 + Math.random() * 0.075;
        const alpha = 0.34 + Math.random() * 0.36;
        addParticle(px, py, pz, pSize, alpha);
      }
    }

    const geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.Float32BufferAttribute(posList, 3));
    geo.setAttribute("color", new THREE.Float32BufferAttribute(colList, 3));
    geo.setAttribute("aSize", new THREE.Float32BufferAttribute(sizeList, 1));
    geo.setAttribute("aAlpha", new THREE.Float32BufferAttribute(alphaList, 1));

    return { geometry: geo };
  }, [isMobile]);

  useEffect(() => {
    const handlePointerMove = (e: PointerEvent) => {
      const rect = containerRef.current?.getBoundingClientRect();
      if (!rect || rect.width === 0 || rect.height === 0) return;
      const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      const ny = -(((e.clientY - rect.top) / rect.height) * 2 - 1);
      if (nx < -1.1 || nx > 1.1 || ny < -1.1 || ny > 1.1) {
        mouseRef.current.x = -10;
        mouseRef.current.y = -10;
      } else {
        mouseRef.current.x = nx;
        mouseRef.current.y = ny;
      }
    };
    const handlePointerLeave = () => {
      mouseRef.current.x = -10;
      mouseRef.current.y = -10;
    };
    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    document.addEventListener("mouseleave", handlePointerLeave);
    return () => {
      window.removeEventListener("pointermove", handlePointerMove);
      document.removeEventListener("mouseleave", handlePointerLeave);
    };
  }, [containerRef]);

  useFrame((state, delta) => {
    if (innerRef.current) {
      innerRef.current.rotation.y += delta * 0.24;
      innerRef.current.rotation.x += delta * 0.05;
    }

    smoothMouseRef.current.x = THREE.MathUtils.lerp(
      smoothMouseRef.current.x,
      mouseRef.current.x,
      Math.min(1, delta * 10)
    );
    smoothMouseRef.current.y = THREE.MathUtils.lerp(
      smoothMouseRef.current.y,
      mouseRef.current.y,
      Math.min(1, delta * 10)
    );

    if (outerRef.current && mouseRef.current.x > -5) {
      outerRef.current.rotation.x = THREE.MathUtils.lerp(
        outerRef.current.rotation.x,
        smoothMouseRef.current.y * 0.14,
        delta * 2.5
      );
      outerRef.current.rotation.y = THREE.MathUtils.lerp(
        outerRef.current.rotation.y,
        smoothMouseRef.current.x * 0.18,
        delta * 2.5
      );
    }

    if (shaderRef.current) {
      shaderRef.current.uniforms.uMouse.value.set(
        smoothMouseRef.current.x,
        smoothMouseRef.current.y
      );
      shaderRef.current.uniforms.uAspect.value =
        size.height > 0 ? size.width / size.height : 1.6;
      shaderRef.current.uniforms.uTime.value = state.clock.elapsedTime;
    }
  });

  return (
    <group
      ref={outerRef}
      position={isMobile ? [0.2, 0.2, -1.0] : [2.5, 0.05, -0.5]}
    >
      <group ref={innerRef}>
        <points geometry={geometry}>
          <shaderMaterial
            ref={shaderRef}
            uniforms={uniforms}
            vertexShader={vertexShader}
            fragmentShader={fragmentShader}
            vertexColors
            transparent
            depthWrite={false}
            blending={THREE.AdditiveBlending}
          />
        </points>
      </group>
    </group>
  );
}

export default function NeuralNetwork3D() {
  const [reducedMotion, setReducedMotion] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReducedMotion(mediaQuery.matches);
  }, []);

  if (reducedMotion) {
    return null;
  }

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      style={{
        position: "absolute",
        inset: 0,
        width: "100%",
        height: "100%",
        zIndex: 1,
        pointerEvents: "none",
      }}
    >
      <Canvas
        camera={{ position: [0, 0, 10], fov: 55 }}
        dpr={[1, 2]}
        gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      >
        <ParticleConstellation containerRef={containerRef} />
      </Canvas>
    </div>
  );
}
