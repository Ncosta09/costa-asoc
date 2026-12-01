import { ImageResponse } from "next/og";
import { site } from "@/content/site";
import { ISOTIPO_PATH, ISOTIPO_VIEWBOX } from "@/lib/brand";

export const alt = `${site.name} · ${site.tagline}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

// OG del rediseño (Figma 2026-11): navy, isotipo blanco y acento celeste.
export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 80,
          background: "#122750",
          color: "#ffffff",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 24 }}>
          <svg width="98" height="63" viewBox={ISOTIPO_VIEWBOX} fill="#ffffff">
            <path d={ISOTIPO_PATH} fillRule="evenodd" clipRule="evenodd" />
          </svg>
          <div style={{ display: "flex", flexDirection: "column", fontSize: 32, lineHeight: 1.1 }}>
            <span>Estudio Costa</span>
            <span>&amp; Asociados</span>
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
          <div style={{ fontSize: 22, color: "#C5D5EA", letterSpacing: "0.08em", textTransform: "uppercase" }}>
            Administración de consorcios
          </div>
          <div style={{ display: "flex", flexWrap: "wrap", fontSize: 60, lineHeight: 1.12, letterSpacing: "-0.03em", maxWidth: 980 }}>
            Gestión transparente y control financiero riguroso, con Contadores Públicos al frente.
          </div>
          <div style={{ fontSize: 22, color: "rgba(255,255,255,0.75)", marginTop: 6 }}>
            {`CABA · Desde ${site.founded} · RPA 8192 · CAPHAI 2903`}
          </div>
        </div>
      </div>
    ),
    { ...size },
  );
}
