"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

interface RevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
}

export function Reveal({ children, className = "", delay = 0 }: RevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    if (
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) {
            setVisible(false);
          } else if (
            entry.intersectionRatio >= 0.08 ||
            entry.boundingClientRect.height > window.innerHeight * 0.75
          ) {
            setVisible(true);
          }
        }
      },
      {
        threshold: [0, 0.08, 0.2],
        rootMargin: "0px 0px -16px 0px",
      }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      data-visible={visible ? "true" : "false"}
      style={{
        transitionDelay: visible && delay > 0 ? `${Math.round(delay * 1000)}ms` : "0ms",
      }}
      className={`scroll-reveal ${className}`}
    >
      {children}
    </div>
  );
}
