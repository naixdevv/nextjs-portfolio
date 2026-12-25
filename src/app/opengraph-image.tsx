import { ImageResponse } from "next/og"

export const alt = "Supanai Hilmee — Front-End & Flutter Mobile Developer"
export const size = {
  width: 1200,
  height: 630,
}
export const contentType = "image/png"

export default function OpenGraphImage() {
  const stack = ["Flutter", "React.js", "Next.js", "Vue.js", "TypeScript", "Node.js"]

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "64px",
          backgroundColor: "#09090b",
          color: "#f8fafc",
          fontFamily: "sans-serif",
          backgroundImage:
            "radial-gradient(circle at 85% 15%, rgba(99, 102, 241, 0.25), transparent 45%), radial-gradient(circle at 15% 85%, rgba(34, 211, 238, 0.16), transparent 45%)",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "12px",
            fontSize: "24px",
            color: "#818cf8",
            fontWeight: 600,
          }}
        >
          <span
            style={{
              width: "12px",
              height: "12px",
              borderRadius: "9999px",
              backgroundColor: "#10b981",
            }}
          />
          <span>supanai.dev</span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
          <div
            style={{
              fontSize: "68px",
              fontWeight: 700,
              letterSpacing: "-0.02em",
              lineHeight: 1.1,
            }}
          >
            Supanai Hilmee
          </div>
          <div
            style={{
              fontSize: "34px",
              color: "#22d3ee",
              fontWeight: 600,
            }}
          >
            Front-End & Flutter Mobile Developer · 7+ Years
          </div>
          <div
            style={{
              fontSize: "24px",
              color: "#94a3b8",
              maxWidth: "900px",
              lineHeight: 1.4,
            }}
          >
            Building fast, accessible web and cross-platform mobile applications with clean UI/UX.
          </div>
        </div>

        <div style={{ display: "flex", gap: "12px", flexWrap: "wrap" }}>
          {stack.map((item) => (
            <div
              key={item}
              style={{
                padding: "10px 20px",
                borderRadius: "9999px",
                backgroundColor: "#111116",
                border: "1px solid #272732",
                color: "#e2e8f0",
                fontSize: "20px",
              }}
            >
              {item}
            </div>
          ))}
        </div>
      </div>
    ),
    { ...size }
  )
}
