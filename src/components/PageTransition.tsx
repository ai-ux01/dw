"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";

export function PageTransition({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const prevPath = useRef<string | null>(null);
  const [enter, setEnter] = useState(true);

  useEffect(() => {
    if (prevPath.current === null) {
      prevPath.current = pathname;
      return;
    }
    if (prevPath.current === pathname) return;
    prevPath.current = pathname;

    const reduce =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) {
      setEnter(true);
      return;
    }

    setEnter(false);
    const t = requestAnimationFrame(() => {
      setEnter(true);
    });
    return () => cancelAnimationFrame(t);
  }, [pathname]);

  return (
    <div
      className={`page-transition-root transform-gpu ${enter ? "page-transition-root--in" : "page-transition-root--out"}`}
    >
      {children}
    </div>
  );
}
