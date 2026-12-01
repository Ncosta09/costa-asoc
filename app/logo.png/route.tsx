import { ImageResponse } from "next/og";
import { ISOTIPO_PATH, ISOTIPO_VIEWBOX } from "@/lib/brand";

// Logo para el schema (Organization.logo): isotipo navy sobre blanco, cuadrado de 512.
// Google pide mínimo 112x112 y fondo que funcione en blanco.
export const dynamic = "force-static";

export function GET() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", background: "#ffffff" }}>
        <svg width="380" height="243" viewBox={ISOTIPO_VIEWBOX} fill="#122750">
          <path d={ISOTIPO_PATH} fillRule="evenodd" clipRule="evenodd" />
        </svg>
      </div>
    ),
    { width: 512, height: 512 },
  );
}
