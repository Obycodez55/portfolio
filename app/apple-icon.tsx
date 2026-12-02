import { ImageResponse } from "next/og";
import { ogFonts } from "./og";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

// iOS rounds the corners itself, so this one is a full square.
export default async function AppleIcon() {
  const fonts = (await ogFonts()).filter((f) => f.weight === 600);
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#e9b44c",
          color: "#0e1013",
          fontFamily: "Sora",
          fontWeight: 600,
          fontSize: 90,
          letterSpacing: -5,
        }}
      >
        AO
      </div>
    ),
    { ...size, fonts },
  );
}
