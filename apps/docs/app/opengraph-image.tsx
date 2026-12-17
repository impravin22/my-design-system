import { ImageResponse } from "next/og";

export const dynamic = "force-static";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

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
          background: "#c86b3c",
          color: "#fffdf9",
          padding: "72px",
        }}
      >
        <div style={{ fontSize: 28, letterSpacing: 4 }}>IMPAVIN22</div>
        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          <div style={{ fontSize: 76, fontWeight: 700, lineHeight: 1 }}>My Design System</div>
          <div style={{ fontSize: 32 }}>Tokens, accessible components, and a public registry.</div>
        </div>
      </div>
    ),
    { ...size },
  );
}
