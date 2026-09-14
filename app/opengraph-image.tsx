import { ImageResponse } from "next/og";

export const alt = "Naman Sharma | Software Developer";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#0a0a0b",
          color: "#f6f4ef",
          padding: "80px",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", fontSize: 30, color: "#3d6bff" }}>
          Naman Sharma
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ display: "flex", fontSize: 72, lineHeight: 1.1, fontWeight: 600 }}>
            Software Developer
          </div>
          <div
            style={{
              display: "flex",
              fontSize: 30,
              color: "rgba(246,244,239,0.6)",
              marginTop: 20,
              maxWidth: 900,
            }}
          >
            Building full-stack and AI-integrated web applications.
          </div>
        </div>
        <div style={{ display: "flex", fontSize: 24, color: "rgba(246,244,239,0.5)" }}>
          React.js · Next.js · Node.js · PostgreSQL · TypeScript
        </div>
      </div>
    ),
    { ...size }
  );
}
