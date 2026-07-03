"use client";

import { useEffect, useRef } from "react";

type MatrixRainProps = {
  className?: string;
};

const characters = "アイウエオカキクケコサシスセソタチツテト0123456789ABCDEF";

export function MatrixRain({ className = "" }: MatrixRainProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const context = canvas.getContext("2d");
    if (!context) return;

    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    let shouldPause = document.hidden || mediaQuery.matches;
    let animationFrame = 0;
    let lastTime = 0;

    const columns = 48;
    const drops = Array.from({ length: columns }, () => ({
      x: Math.random() * 100,
      y: Math.random() * 100,
      speed: 0.4 + Math.random() * 0.6,
      trail: Math.floor(6 + Math.random() * 8),
    }));

    const resize = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      const rect = parent.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = rect.width * dpr;
      canvas.height = rect.height * dpr;
      context.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const render = (timestamp: number) => {
      if (shouldPause) {
        animationFrame = 0;
        return;
      }

      const width = canvas.clientWidth;
      const height = canvas.clientHeight;
      const delta = lastTime ? (timestamp - lastTime) / 16 : 1;
      lastTime = timestamp;

      context.clearRect(0, 0, width, height);
      context.font = "12px monospace";
      context.fillStyle = "rgba(37, 99, 235, 0.08)";

      drops.forEach((drop, index) => {
        const x = (drop.x / 100) * width;
        const y = (drop.y / 100) * height;
        const char = characters[Math.floor(Math.random() * characters.length)];

        for (let line = 0; line < drop.trail; line += 1) {
          const alpha = Math.max(0.06, 0.18 - line * 0.02);
          context.fillStyle = `rgba(37, 99, 235, ${alpha})`;
          context.fillText(char, x, y + line * 14);
        }

        drop.y += drop.speed * delta;
        if (drop.y > 120) {
          drop.y = -10 - index * 0.4;
          drop.x = Math.random() * 100;
        }
      });

      animationFrame = window.requestAnimationFrame(render);
    };

    const handleVisibility = () => {
      shouldPause = document.hidden || mediaQuery.matches;
      if (!shouldPause && !animationFrame) {
        lastTime = 0;
        animationFrame = window.requestAnimationFrame(render);
      }
    };

    resize();
    handleVisibility();

    window.addEventListener("resize", resize);
    document.addEventListener("visibilitychange", handleVisibility);
    mediaQuery.addEventListener("change", handleVisibility);

    return () => {
      window.cancelAnimationFrame(animationFrame);
      window.removeEventListener("resize", resize);
      document.removeEventListener("visibilitychange", handleVisibility);
      mediaQuery.removeEventListener("change", handleVisibility);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={["pointer-events-none absolute inset-0 h-full w-full", className].filter(Boolean).join(" ")}
    />
  );
}
