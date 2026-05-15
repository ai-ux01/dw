"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

type StaggerGridProps = {
  children: ReactNode;
  className?: string;
  /** Use `"div"` for grids of non-list items (e.g. stats cards). */
  listTag?: "ul" | "ol" | "div";
};

export function StaggerGrid({ children, className = "", listTag = "ul" }: StaggerGridProps) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(false);

  useEffect(() => {
    const el = wrapRef.current;
    if (!el) return;

    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");

    const apply = () => {
      if (mq.matches) {
        setActive(true);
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
          setActive(true);
          io.disconnect();
        }
      },
      { threshold: 0.08, rootMargin: "0px 0px -6% 0px" },
    );
    io.observe(el);
    return () => {
      mq.removeEventListener("change", apply);
      io.disconnect();
    };
  }, []);

  const listClass = `${className} stagger-grid ${active ? "stagger-grid--active" : ""}`.trim();

  const inner =
    listTag === "ol" ? (
      <ol className={listClass}>{children}</ol>
    ) : listTag === "div" ? (
      <div className={listClass}>{children}</div>
    ) : (
      <ul className={listClass}>{children}</ul>
    );

  return (
    <div ref={wrapRef} className="w-full">
      {inner}
    </div>
  );
}
