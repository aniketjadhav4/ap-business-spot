import { ImageResponse } from "next/og";
import { siteConfig } from "@/config/site";

export const alt = `${siteConfig.name}: ${siteConfig.tagline}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/** Social share image (1200x630). Generated at build time from the site name and tagline. */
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
          background: "#0b1120",
          color: "#ffffff",
          padding: 72,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 16, fontSize: 32, fontWeight: 600 }}>
          <div
            style={{
              width: 48,
              height: 48,
              borderRadius: 14,
              background: "#3ddc97",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              color: "#0b1120",
              fontSize: 30,
            }}
          >
            ↗
          </div>
          {siteConfig.name}
        </div>

        <div style={{ display: "flex", flexDirection: "column", fontSize: 112, fontWeight: 700, lineHeight: 1 }}>
          <span>Build.</span>
          <span>Optimize.</span>
          <span style={{ color: "#3ddc97" }}>Grow.</span>
        </div>

        <div style={{ fontSize: 28, color: "rgba(255,255,255,0.7)" }}>
          Websites, digital systems &amp; growth strategies for businesses
        </div>
      </div>
    ),
    size,
  );
}
