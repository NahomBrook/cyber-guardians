"use client";

import { useEffect, useMemo, useState } from "react";

const nodes = [
  { x: 10, y: 20 },
  { x: 30, y: 15 },
  { x: 55, y: 25 },
  { x: 80, y: 15 },
  { x: 90, y: 35 },
  { x: 25, y: 65 },
  { x: 70, y: 70 },
  { x: 85, y: 85 },
];

type CircuitLinesProps = {
  className?: string;
};

export function CircuitLines({ className = "" }: CircuitLinesProps) {
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReducedMotion(mediaQuery.matches);
    update();
    mediaQuery.addEventListener("change", update);
    return () => mediaQuery.removeEventListener("change", update);
  }, []);

  const pathData = useMemo(() => {
    const points = nodes.map((node) => `${node.x},${node.y}`).join(" ");
    return `M ${points}`.replace(/ /g, " L ");
  }, []);

  if (reducedMotion) return null;

  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 100 100"
      className={["pointer-events-none absolute inset-0 h-full w-full opacity-[0.06]", className].filter(Boolean).join(" ")}
    >
      <path
        d={pathData}
        fill="none"
        stroke="rgba(37, 99, 235, 0.35)"
        strokeWidth="0.25"
        strokeLinecap="round"
      />
      <path
        d={pathData}
        fill="none"
        stroke="rgba(37, 99, 235, 0.65)"
        strokeWidth="0.08"
        strokeLinecap="round"
        style={{ animation: "circuitPulse 6s ease-in-out infinite" }}
      />
      {nodes.map((node, index) => (
        <circle key={`${node.x}-${node.y}`} cx={node.x} cy={node.y} r={0.6 + (index % 2) * 0.25} fill="rgba(37,99,235,0.6)" />
      ))}
    </svg>
  );
}
