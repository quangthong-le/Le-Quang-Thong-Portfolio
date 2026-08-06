import { ImageResponse } from "next/og";
import { siteContent } from "@/src/content/site";

export const runtime = "nodejs";
export const alt = `${siteContent.person.name}, ${siteContent.person.role}`;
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
          background: "#101318",
          color: "#edf1f5",
          padding: "68px 74px",
          fontFamily: "Arial, sans-serif",
        }}
      >
        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 24 }}>
          <span>{siteContent.person.name}</span>
          <span style={{ color: "#87a6ff" }}>{siteContent.person.role}</span>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 28 }}>
          <div style={{ fontSize: 72, lineHeight: 1.05, letterSpacing: "-3px", maxWidth: 960 }}>
            Search visibility, shaped into clearer website journeys.
          </div>
          <div style={{ width: 220, height: 12, background: "#87a6ff" }} />
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 22, color: "#a7b0bc" }}>
          <span>SEO strategy / information architecture / implementation</span>
          <span>{siteContent.person.location}</span>
        </div>
      </div>
    ),
    size,
  );
}
