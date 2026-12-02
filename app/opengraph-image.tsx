import { ImageResponse } from "next/og";

export const runtime = "edge";
export const alt = "Arif Ali · Freelance Web Developer & AI Specialist";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default async function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          height: "100%",
          width: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: "#111111",
          padding: "64px 80px",
          fontFamily: "system-ui, -apple-system, BlinkMacSystemFont, sans-serif",
          border: "14px solid #1C1C1C",
        }}
      >
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
            <div
              style={{
                width: "52px",
                height: "52px",
                borderRadius: "14px",
                backgroundColor: "#D9541E",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                color: "#FFFFFF",
                fontSize: "28px",
                fontWeight: "bold",
              }}
            >
              A
            </div>
            <div style={{ display: "flex", flexDirection: "column" }}>
              <span style={{ color: "#F3EEE3", fontSize: "24px", fontWeight: "bold", letterSpacing: "-0.5px" }}>
                Arif Ali
              </span>
              <span style={{ color: "#A6A097", fontSize: "14px", fontWeight: 500 }}>
                Freelance Web Developer &amp; AI Specialist
              </span>
            </div>
          </div>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "8px",
              padding: "8px 16px",
              borderRadius: "9999px",
              backgroundColor: "rgba(217, 84, 30, 0.15)",
              border: "1px solid rgba(217, 84, 30, 0.3)",
              color: "#E0632E",
              fontSize: "14px",
              fontWeight: 600,
              textTransform: "uppercase",
              letterSpacing: "1px",
            }}
          >
            📍 Kolkata, India · Remote Worldwide
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
          <h1
            style={{
              fontSize: "64px",
              fontWeight: 800,
              color: "#F3EEE3",
              lineHeight: 1.08,
              letterSpacing: "-1.5px",
              margin: 0,
            }}
          >
            Build better systems.
            <br />
            <span style={{ color: "#E0632E" }}>Run a better business.</span>
          </h1>
          <p
            style={{
              fontSize: "22px",
              color: "#A6A097",
              lineHeight: 1.45,
              margin: 0,
              maxWidth: "920px",
            }}
          >
            Next.js web applications, headless Shopify storefronts, event-driven n8n automations, and practical AI tools.
          </p>
        </div>

        <div style={{ display: "flex", gap: "12px", flexWrap: "wrap" }}>
          {["Next.js 16", "React 19", "n8n Pipelines", "Headless Shopify", "Supabase", "TypeScript"].map((tag) => (
            <div
              key={tag}
              style={{
                padding: "8px 16px",
                borderRadius: "8px",
                backgroundColor: "#1A1A1A",
                border: "1px solid #2B2B2B",
                color: "#F3EEE3",
                fontSize: "15px",
                fontWeight: 600,
              }}
            >
              {tag}
            </div>
          ))}
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
