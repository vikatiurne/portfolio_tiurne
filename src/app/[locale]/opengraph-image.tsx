import { ImageResponse } from "next/og";
import { routing } from "@/i18n/routing";

export const alt = "Viktoriya Tiurne — Portfolio";

export const size = {
  width: 1200,
  height: 630,
};

export const contentType = "image/png";

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "linear-gradient(135deg, #09090b 0%, #18181b 55%, #0f172a 100%)",
          color: "#fafafa",
          padding: 80,
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
          <div
            style={{
              width: 20,
              height: 20,
              borderRadius: 999,
              background: "#8b5cf6",
              boxShadow: "0 0 28px rgba(139,92,246,0.9)",
            }}
          />
          <div style={{ fontSize: 26, letterSpacing: 3, color: "#a1a1aa" }}>
            PORTFOLIO / 2026
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 26 }}>
          <div
            style={{
              fontSize: 84,
              fontWeight: 700,
              letterSpacing: -3,
              lineHeight: 1.02,
              maxWidth: 920,
            }}
          >
            Building complex web applications.
          </div>
          <div style={{ fontSize: 30, color: "#a1a1aa", maxWidth: 860 }}>
            Frontend / Fullstack engineer · AI systems · Hardware integrations
          </div>
        </div>

        <div style={{ display: "flex", gap: 12 }}>
          {["React", "Next.js", "TypeScript", "AI", "Web Serial"].map((label) => (
            <div
              key={label}
              style={{
                display: "flex",
                padding: "12px 24px",
                borderRadius: 999,
                border: "1px solid rgba(255,255,255,0.12)",
                background: "rgba(255,255,255,0.05)",
                fontSize: 22,
                color: "#d4d4d8",
              }}
            >
              {label}
            </div>
          ))}
        </div>
      </div>
    ),
    { ...size },
  );
}
