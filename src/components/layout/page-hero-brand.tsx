import { Logo } from "@/components/brand/logo";

/** Centered logo for auth / conversion pages */
export function PageHeroBrand() {
  return (
    <div className="mb-8 flex justify-center lg:justify-start">
      <Logo variant="horizontal" size="lg" />
    </div>
  );
}
