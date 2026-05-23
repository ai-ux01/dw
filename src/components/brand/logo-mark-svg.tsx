import { cn } from "@/lib/utils";

const sizeMap = { sm: "h-7 w-7", md: "h-9 w-9", lg: "h-11 w-11" };

export function LogoMarkSvg({
  className,
  size = "md",
}: {
  className?: string;
  size?: "sm" | "md" | "lg";
}) {
  return (
    <svg
      viewBox="0 0 48 48"
      fill="none"
      className={cn(sizeMap[size], "shrink-0", className)}
      aria-hidden
    >
      <path
        d="M24 3.5L39.25 10.4V23.1C39.25 32.35 32.45 40.55 24 43.5C15.55 40.55 8.75 32.35 8.75 23.1V10.4L24 3.5Z"
        className="stroke-[#0F172A] dark:stroke-[#F8FAFC]"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <path
        d="M24 13.5L16.75 33.25H20.35L21.85 28.75H26.15L27.65 33.25H31.25L24 13.5Z"
        fill="#2563EB"
      />
      <path
        d="M22.05 26.25H25.95L24 21.25L22.05 26.25Z"
        className="fill-[#0F172A] dark:fill-[#F8FAFC]"
      />
      <path d="M12.5 21.75H31.5" stroke="#10B981" strokeWidth="2" strokeLinecap="round" />
      <path
        d="M31.5 18.25C33.85 19.35 35.25 21.45 35.25 21.75C35.25 22.05 33.85 24.15 31.5 25.25"
        stroke="#10B981"
        strokeWidth="1.25"
        strokeLinecap="round"
        fill="none"
        opacity="0.7"
      />
      <circle cx="33.75" cy="21.75" r="2" fill="#10B981" />
    </svg>
  );
}
