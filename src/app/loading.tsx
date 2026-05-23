import { LogoMarkSvg } from "@/components/brand/logo-mark-svg";

export default function Loading() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-4 bg-background">
      <div className="relative">
        <LogoMarkSvg size="lg" className="animate-pulse" />
        <div className="absolute inset-0 animate-ping opacity-20">
          <LogoMarkSvg size="lg" />
        </div>
      </div>
      <p className="text-sm font-medium tracking-wide text-muted-foreground">Loading AVISOFT</p>
    </div>
  );
}
