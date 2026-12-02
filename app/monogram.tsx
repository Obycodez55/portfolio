import { ImageResponse } from "next/og";
import { ogFonts } from "./og";

// "AO" monogram used for the favicon and the home-screen icon until there's a
// logo. Replace this file's drawing when the logo exists.
export async function monogram(size: number) {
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
          borderRadius: size * 0.22,
          color: "#0e1013",
          fontFamily: "Sora",
          fontWeight: 600,
          fontSize: size * 0.5,
          letterSpacing: -size * 0.03,
        }}
      >
        AO
      </div>
    ),
    { width: size, height: size, fonts },
  );
}
