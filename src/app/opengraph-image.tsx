import { ImageResponse } from "next/og";

export const runtime = "edge";
export const alt = "AVISOFT — AI Workforce Infrastructure";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OgImage() {
  return new ImageResponse(
    (
      <div
        style={{
          height: "100%",
          width: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: 80,
          background: "#0F172A",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 20, marginBottom: 48 }}>
          <svg width="72" height="72" viewBox="0 0 48 48" fill="none">
            <path
              d="M24 3.5L39.25 10.4V23.1C39.25 32.35 32.45 40.55 24 43.5C15.55 40.55 8.75 32.35 8.75 23.1V10.4L24 3.5Z"
              stroke="#F8FAFC"
              strokeWidth="2"
              strokeLinejoin="round"
            />
            <path
              d="M24 13.5L16.75 33.25H20.35L21.85 28.75H26.15L27.65 33.25H31.25L24 13.5Z"
              fill="#2563EB"
            />
            <path d="M22.05 26.25H25.95L24 21.25L22.05 26.25Z" fill="#F8FAFC" />
            <path d="M12.5 21.75H31.5" stroke="#10B981" strokeWidth="2" strokeLinecap="round" />
            <circle cx="33.75" cy="21.75" r="2" fill="#10B981" />
          </svg>
          <span
            style={{
              fontSize: 40,
              fontWeight: 700,
              color: "#F8FAFC",
              letterSpacing: "0.06em",
            }}
          >
            AVISOFT
          </span>
        </div>
        <div
          style={{
            fontSize: 64,
            fontWeight: 800,
            color: "#F8FAFC",
            lineHeight: 1.1,
            maxWidth: 900,
            letterSpacing: -2,
          }}
        >
          Run workforce ops on autopilot
        </div>
        <div style={{ marginTop: 24, fontSize: 28, color: "#94A3B8", maxWidth: 800 }}>
          AI payroll · HRMS · KYC APIs · Compliance automation
        </div>
      </div>
    ),
    { ...size }
  );
}
