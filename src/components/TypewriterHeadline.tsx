"use client";

import { useReducedMotion } from "framer-motion";
import { useEffect, useState } from "react";

type TypewriterHeadlineProps = {
  text: string;
  className?: string;
  accentClassName?: string;
};

export function TypewriterHeadline({ text, className = "", accentClassName = "" }: TypewriterHeadlineProps) {
  const prefersReducedMotion = useReducedMotion();
  const [displayText, setDisplayText] = useState(prefersReducedMotion ? text : "");
  const [showCursor, setShowCursor] = useState(!prefersReducedMotion);

  useEffect(() => {
    if (prefersReducedMotion) {
      const timeout = window.setTimeout(() => {
        setDisplayText(text);
        setShowCursor(false);
      }, 0);
      return () => window.clearTimeout(timeout);
    }

    let index = 0;
    const resetTimeout = window.setTimeout(() => {
      setDisplayText("");
      setShowCursor(false);
    }, 0);

    const interval = window.setInterval(() => {
      setDisplayText(text.slice(0, index + 1));
      index += 1;
      if (index >= text.length) {
        window.clearInterval(interval);
        window.setTimeout(() => setShowCursor(true), 0);
      }
    }, 45);

    return () => {
      window.clearTimeout(resetTimeout);
      window.clearInterval(interval);
    };
  }, [prefersReducedMotion, text]);

  useEffect(() => {
    if (prefersReducedMotion || !showCursor) return;
    const cursor = window.setInterval(() => setShowCursor((value) => !value), 540);
    return () => window.clearInterval(cursor);
  }, [prefersReducedMotion, showCursor]);

  return (
    <span className={className}>
      {displayText}
      {showCursor ? <span className={accentClassName}>|</span> : null}
    </span>
  );
}
