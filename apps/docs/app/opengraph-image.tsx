import { ImageResponse } from "next/og";
import baseTokens from "@impravin22/tokens/base.tokens.json";

// Rendered once at build time for the static GitHub Pages export.
export const dynamic = "force-static";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

// The image is rendered outside any stylesheet, so it reads the palette tokens directly: the light
// theme's primary and its foreground.
const background = baseTokens.color.blue["700"].$value;
const foreground = baseTokens.color.absolute.white.$value;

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
          background,
          color: foreground,
          padding: "72px",
        }}
      >
        <div style={{ fontSize: 28 }}>impravin22</div>
        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          <div style={{ fontSize: 76, fontWeight: 700, lineHeight: 1 }}>My Design System</div>
          <div style={{ fontSize: 32 }}>Tokens, accessible components, and a public registry.</div>
        </div>
      </div>
    ),
    { ...size },
  );
}
