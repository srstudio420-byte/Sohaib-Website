import { ImageResponse } from "next/og";
import { personal } from "@/data/personal";

export const alt = `${personal.name} — ${personal.role}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/** Default social share image (theme colours). Replace with a static file if you prefer. */
export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          background: "#0f3d3a",
          color: "#f5dabf",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 72,
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ fontSize: 22, letterSpacing: 8, color: "#a9a794", textTransform: "uppercase" }}>
          {personal.hero.label}
        </div>
        <div style={{ display: "flex", flexDirection: "column", fontSize: 92, lineHeight: 0.95, letterSpacing: -3 }}>
          <span>Turning Ideas Into</span>
          <span>Visual Experiences.</span>
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 24, color: "#c98a8f" }}>
          <span>{personal.name}</span>
          <span>Creativity · Storytelling · Visual Impact</span>
        </div>
      </div>
    ),
    size,
  );
}
