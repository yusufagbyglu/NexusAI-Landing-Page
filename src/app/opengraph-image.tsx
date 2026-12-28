import { ImageResponse } from "next/og";
import { siteConfig } from "@/lib/site";

export const alt = `${siteConfig.name}: AI customer support concept project`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        padding: 80,
        color: "#f8fafc",
        backgroundColor: "#020617",
        backgroundImage: "linear-gradient(135deg, #020617 55%, #3b1a78 100%)",
      }}
    >
      <div style={{ display: "flex", fontSize: 40 }}>{siteConfig.name}</div>
      <div
        style={{
          display: "flex",
          maxWidth: 960,
          fontSize: 76,
          lineHeight: 1.1,
          letterSpacing: -2,
        }}
      >
        AI-powered customer support that scales with you
      </div>
      <div style={{ display: "flex", fontSize: 30, color: "#a78bfa" }}>
        Concept project built with Next.js and TypeScript
      </div>
    </div>,
    size,
  );
}
