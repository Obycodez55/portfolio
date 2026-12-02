import { ImageResponse } from "next/og";

export const ogSize = { width: 1200, height: 630 };

// Shared layout for the link preview images: dark, with the dot grid.
export function ogImage({ kicker, title, line }: { kicker: string; title: string; line: string }) {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 80,
          background: "#0e1013",
          backgroundImage: "radial-gradient(circle at 16px 16px, #262b33 2px, transparent 3px)",
          backgroundSize: "32px 32px",
          color: "#eceef1",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", fontSize: 30, color: "#e9b44c" }}>{kicker}</div>
        <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
          <div style={{ fontSize: 84, fontWeight: 700, letterSpacing: -3, lineHeight: 1.02 }}>{title}</div>
          <div style={{ fontSize: 34, color: "#c9ced6", maxWidth: 940, lineHeight: 1.3 }}>{line}</div>
        </div>
        <div style={{ display: "flex", fontSize: 26, color: "#9ba3ae" }}>obycodez.com</div>
      </div>
    ),
    ogSize,
  );
}
