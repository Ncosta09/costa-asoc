import { ImageResponse } from "next/og";
import { ISOTIPO_PATH, ISOTIPO_VIEWBOX } from "@/lib/brand";

export const size = { width: 64, height: 64 };
export const contentType = "image/png";

// Favicon: isotipo blanco sobre navy, círculo lleno para que se lea a 16px.
export default function Icon() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", background: "#122750", borderRadius: 14 }}>
        <svg width="46" height="30" viewBox={ISOTIPO_VIEWBOX} fill="#ffffff">
          <path d={ISOTIPO_PATH} fillRule="evenodd" clipRule="evenodd" />
        </svg>
      </div>
    ),
    { ...size },
  );
}
