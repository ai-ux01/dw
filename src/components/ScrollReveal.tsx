"use client";

import { useEffect, useRef, useState } from "react";

type ScrollRevealProps = {
  children: React.ReactNode;
  className?: string;
  /** Extra delay (ms) before the reveal transition runs once in view */
  staggerMs?: number;
};

export function ScrollReveal({
  children,
  className = "",
  staggerMs = 0,
}: ScrollRevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");

    const apply = () => {
      if (mq.matches) {
        setVisible(true);
      }
    };

    apply();
    mq.addEventListener("change", apply);

    if (mq.matches) {
      return () => mq.removeEventListener("change", apply);
    }

    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          setVisible(true);
          io.disconnect();
        }
      },
      { threshold: 0.1, rootMargin: "0px 0px -8% 0px" },
    );
    io.observe(el);
    return () => {
      mq.removeEventListener("change", apply);
      io.disconnect();
    };
  }, []);

  return (
    <div
      ref={ref}
      style={{ transitionDelay: visible ? `${staggerMs}ms` : "0ms" }}
      className={`transform-gpu will-change-[transform,opacity] transition-all duration-[1050ms] ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:duration-200 ${
        visible
          ? "translate-y-0 rotate-0 opacity-100 scale-100 blur-0"
          : "translate-y-14 rotate-[0.35deg] opacity-0 scale-[0.94] blur-[2px]"
      } ${className}`}
    >
      {children}
    </div>
  );
}
