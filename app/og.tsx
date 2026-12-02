import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";

export const ogSize = { width: 1200, height: 630 };

async function asset(path: string) {
  // These images are generated at build time, so reading from the project folder is fine.
  return readFile(join(/*turbopackIgnore: true*/ process.cwd(), path));
}

export async function ogFonts() {
  const [sora600, sora400, inter] = await Promise.all([
    asset("app/fonts/Sora-600.ttf"),
    asset("app/fonts/Sora-400.ttf"),
    asset("app/fonts/Inter-400.ttf"),
  ]);
  return [
    { name: "Sora", data: sora600, weight: 600 as const, style: "normal" as const },
    { name: "Sora", data: sora400, weight: 400 as const, style: "normal" as const },
    { name: "Inter", data: inter, weight: 400 as const, style: "normal" as const },
  ];
}

// Shared layout for link preview images: dark, with the dot grid, the gold
// accent and the photo, so a pasted link looks like the site.
export async function ogImage({ kicker, title, line, photo = true }: { kicker: string; title: string; line: string; photo?: boolean }) {
  const picture = photo ? `data:image/jpeg;base64,${(await asset("public/images/photo.jpg")).toString("base64")}` : null;
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          gap: 64,
          padding: "72px 80px",
          background: "#0e1013",
          backgroundImage: "radial-gradient(circle at 16px 16px, #2a3038 2px, transparent 3px)",
          backgroundSize: "32px 32px",
          color: "#eceef1",
          fontFamily: "Inter",
        }}
      >
        <div style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", height: "100%", flex: 1 }}>
          <div style={{ display: "flex", fontSize: 26, color: "#e9b44c", fontFamily: "Sora" }}>{kicker}</div>
          <div style={{ display: "flex", flexDirection: "column", gap: 22 }}>
            <div style={{ fontFamily: "Sora", fontWeight: 600, fontSize: 76, letterSpacing: -3, lineHeight: 1.02 }}>{title}</div>
            <div style={{ fontSize: 30, color: "#c9ced6", lineHeight: 1.35, maxWidth: 680 }}>{line}</div>
          </div>
          <div style={{ display: "flex", fontSize: 24, color: "#9ba3ae" }}>obycodez.com</div>
        </div>
        {picture ? (
          <img
            src={picture}
            width={330}
            height={412}
            style={{ objectFit: "cover", objectPosition: "50% 30%", borderRadius: 28, border: "2px solid #262b33" }}
            alt=""
          />
        ) : null}
      </div>
    ),
    { ...ogSize, fonts: await ogFonts() },
  );
}
