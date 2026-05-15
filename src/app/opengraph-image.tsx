import { ImageResponse } from "next/og";
import { SITE_NAME } from "@/lib/site-config";

export const dynamic = "force-static";

export const alt = `${SITE_NAME} — Engineering, design, SEO & growth`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 72,
          background: "linear-gradient(135deg, #0a0616 0%, #1a0a32 42%, #0c1824 100%)",
          color: "#fafafa",
          fontFamily: "system-ui, sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          <span
            style={{
              fontSize: 28,
              fontWeight: 700,
              letterSpacing: "-0.03em",
            }}
          >
            Digital
          </span>
          <span
            style={{
              fontSize: 28,
              fontWeight: 700,
              letterSpacing: "-0.03em",
              background: "linear-gradient(90deg, #5eead4, #a7f3d0, #c4b5fd)",
              backgroundClip: "text",
              color: "transparent",
            }}
          >
            Sphere
          </span>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 20, maxWidth: 900 }}>
          <p
            style={{
              margin: 0,
              fontSize: 22,
              fontWeight: 600,
              letterSpacing: "0.28em",
              textTransform: "uppercase",
              color: "rgb(94 234 212 / 0.9)",
            }}
          >
            Transform · Build · Prove · Scale
          </p>
          <p
            style={{
              margin: 0,
              fontSize: 56,
              fontWeight: 650,
              lineHeight: 1.08,
              letterSpacing: "-0.04em",
            }}
          >
            Fast product surfaces, technical SEO, and growth you can audit.
          </p>
          <p style={{ margin: 0, fontSize: 24, color: "rgb(161 161 170)", lineHeight: 1.45 }}>
            Human-led delivery with AI leverage where it earns speed—typed handoffs and senior review
            on what ships.
          </p>
        </div>
        <p style={{ margin: 0, fontSize: 18, color: "rgb(113 113 122)" }}>
          Next.js · TypeScript · GA4 · Search Console
        </p>
      </div>
    ),
    { ...size },
  );
}
