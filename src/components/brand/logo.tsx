"use client";

import Link from "next/link";
import { cn } from "@/lib/utils";
import { LogoMarkSvg } from "@/components/brand/logo-mark-svg";
import { site } from "@/lib/site";

type LogoVariant = "horizontal" | "icon";
type LogoSize = "sm" | "md" | "lg";

const wordmarkSize: Record<LogoSize, string> = {
  sm: "text-base",
  md: "text-lg",
  lg: "text-xl",
};

interface LogoProps {
  variant?: LogoVariant;
  size?: LogoSize;
  className?: string;
  href?: string;
  /** Set false when wrapping in another link */
  linked?: boolean;
}

export function Logo({
  variant = "horizontal",
  size = "md",
  className,
  href = "/",
  linked = true,
}: LogoProps) {
  const content =
    variant === "icon" ? (
      <LogoMarkSvg size={size} />
    ) : (
      <span className="inline-flex items-center gap-2.5">
        <LogoMarkSvg size={size} />
        <span
          className={cn(
            "font-bold tracking-[0.06em] text-[#0F172A] dark:text-[#F8FAFC]",
            wordmarkSize[size]
          )}
        >
          {site.name}
        </span>
      </span>
    );

  const classes = cn(
    "inline-flex items-center rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
    className
  );

  if (!linked) {
    return <span className={classes}>{content}</span>;
  }

  return (
    <Link href={href} className={classes} aria-label="AVISOFT home">
      {content}
    </Link>
  );
}

/** @deprecated Use Logo or LogoMarkSvg */
export function LogoMark({
  className,
  size = "md",
}: {
  className?: string;
  theme?: "light" | "dark";
  size?: "sm" | "md" | "lg";
}) {
  return <LogoMarkSvg className={className} size={size} />;
}
