import { ImageResponse } from "next/og";
import baseTokens from "@impravin22/tokens/base.tokens.json";
import { SYSTEM_MARK_PATH } from "@/components/system-mark";
import { shareImage } from "@/lib/share-image";

// A route with a file extension, so GitHub Pages serves it as image/png. Next.js's opengraph-image
// convention exports a file without one, which Pages sends as application/octet-stream.
export const dynamic = "force-static";

// The image is rendered outside any stylesheet, so it reads the palette tokens directly: the light
// theme's primary and its foreground.
const background = baseTokens.color.blue["700"].$value;
const foreground = baseTokens.color.absolute.white.$value;

export function GET(): ImageResponse {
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
        <svg width="112" height="112" viewBox="0 0 64 64" aria-hidden="true">
          <path d={SYSTEM_MARK_PATH} fill={foreground} />
        </svg>
        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          <div style={{ fontSize: 76, fontWeight: 700, lineHeight: 1 }}>My Design System</div>
          <div style={{ fontSize: 32 }}>Tokens, accessible components, and a public registry.</div>
        </div>
      </div>
    ),
    { width: shareImage.width, height: shareImage.height },
  );
}
