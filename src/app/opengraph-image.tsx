import { ImageResponse } from "next/og";

export const alt = "WebToGrowth — websites and software that pay for themselves";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OgImage() {
  return new ImageResponse(
    (
      <div
        style={{
          height: "100%",
          width: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: 80,
          background: "linear-gradient(135deg,#0F172A 0%,#1e3a8a 55%,#06B6D4 140%)",
          color: "white",
        }}
      >
        <div style={{ fontSize: 28, opacity: 0.8 }}>WebToGrowth</div>
        <div style={{ fontSize: 64, marginTop: 16, lineHeight: 1.1, maxWidth: 900 }}>
          Websites and software that pay for themselves.
        </div>
      </div>
    ),
    { ...size },
  );
}
