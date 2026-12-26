import { ImageResponse } from "next/og";

export const alt = "Burak Asarcikli, Full-Stack Developer in Istanbul";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        background: "#F3F6FB",
        color: "#0E1A2B",
        padding: "48px",
        fontFamily: "sans-serif",
      }}
    >
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          justifyContent: "space-between",
          background: "#FFFFFF",
          border: "2px solid #D9E2EF",
          borderRadius: "28px",
          overflow: "hidden",
        }}
      >
        <div
          style={{
            width: "70%",
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            padding: "56px",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 14, fontSize: 22, fontWeight: 600 }}>
            <span
              style={{
                width: 42,
                height: 42,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                borderRadius: "12px",
                color: "#FFFFFF",
                background: "#1D4FD7",
                fontSize: 16,
                fontWeight: 700,
              }}
            >
              BA
            </span>
            <span>Burak Asarcikli</span>
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
            <span
              style={{
                fontSize: 56,
                fontWeight: 600,
                letterSpacing: "-2px",
                lineHeight: 1.08,
                color: "#0E1A2B",
              }}
            >
              Full-stack developer who follows problems end to end.
            </span>
            <span style={{ fontSize: 24, lineHeight: 1.45, color: "#45546A" }}>
              PostgreSQL, .NET, TypeScript, React &amp; Next.js in Istanbul.
            </span>
          </div>

          <div style={{ display: "flex", gap: 12, fontSize: 18, color: "#1D4FD7", fontWeight: 600 }}>
            <span style={{ padding: "8px 16px", borderRadius: 999, background: "#E9F0FC" }}>
              Fabrikod
            </span>
            <span style={{ padding: "8px 16px", borderRadius: 999, background: "#E9F0FC" }}>
              Fuyabe Software
            </span>
            <span style={{ padding: "8px 16px", borderRadius: 999, background: "#E9F0FC" }}>
              Istanbul Medeniyet University
            </span>
          </div>
        </div>

        <div
          style={{
            width: "30%",
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            padding: "56px 40px",
            background: "#0C2260",
            color: "#FFFFFF",
          }}
        >
          <span style={{ color: "#DCE7FF", fontSize: 18, fontWeight: 600 }}>
            Portfolio
          </span>
          <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
            <span style={{ fontSize: 48, fontWeight: 600, letterSpacing: "-1.5px" }}>
              30,000+
            </span>
            <span style={{ color: "#DCE7FF", fontSize: 20, lineHeight: 1.4 }}>
              Monthly active users on Tercih Rehberim (Fuyabe, 2025).
            </span>
          </div>
          <span style={{ color: "#DCE7FF", fontSize: 18 }}>
            burak-asarcikli.vercel.app
          </span>
        </div>
      </div>
    </div>,
    size,
  );
}
