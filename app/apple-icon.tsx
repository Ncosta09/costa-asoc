import { ImageResponse } from "next/og";
import { ISOTIPO_PATH, ISOTIPO_VIEWBOX } from "@/lib/brand";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", background: "#122750" }}>
        <svg width="120" height="77" viewBox={ISOTIPO_VIEWBOX} fill="#ffffff">
          <path d={ISOTIPO_PATH} fillRule="evenodd" clipRule="evenodd" />
        </svg>
      </div>
    ),
    { ...size },
  );
}
