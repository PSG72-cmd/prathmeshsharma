import { ImageResponse } from "next/og";
import { headline } from "@/lib/data";

export const alt = `Prathmesh Sharma · ${headline} · Ahmedabad, India`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function SocialImage() {
  return new ImageResponse(
    <div style={{ display: "flex", padding: 38, width: "100%", height: "100%", background: "#14100C", color: "#F4E9D4" }}>
      <div style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", border: "2px solid #5B4632", padding: 54, width: "100%" }}>
        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 26, color: "#F0A04B", letterSpacing: 4 }}>
          <span>PS_</span><span>AHMEDABAD / IN</span>
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <span style={{ fontSize: 98, fontWeight: 700, letterSpacing: -5 }}>Prathmesh Sharma</span>
          <span style={{ fontSize: 42, lineHeight: 1.2, marginTop: 12, maxWidth: 910, color: "#F4D9A0" }}>{headline}</span>
        </div>
        <span style={{ fontSize: 25, letterSpacing: 3 }}>CASE STUDIES   /   LIVE APPS   /   PLAYGROUND</span>
      </div>
    </div>,
    size
  );
}
