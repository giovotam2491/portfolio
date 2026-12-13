import { ImageResponse } from "next/og";

export const alt =
  "Nguyen Tan Tai — Full-Stack & AI-Native Product Engineer";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          width: "100%",
          height: "100%",
          padding: "56px 64px",
          backgroundColor: "#07090D",
          color: "#F3F6FA",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            width: "100%",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "14px",
            }}
          >
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                width: "48px",
                height: "48px",
                borderRadius: "10px",
                border: "1px solid rgba(255, 255, 255, 0.2)",
                backgroundColor: "#0E1219",
                fontSize: "20px",
                fontWeight: 700,
                color: "#F3F6FA",
              }}
            >
              <span>NT</span>
              <span style={{ color: "#38BDF8" }}>.</span>
            </div>
            <span
              style={{
                fontSize: "20px",
                fontWeight: 600,
                color: "#C2CCD9",
              }}
            >
              portfolio-alpha-fawn-v0a28c5xc6.vercel.app
            </span>
          </div>

          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "10px",
              padding: "8px 16px",
              borderRadius: "8px",
              border: "1px solid rgba(56, 189, 248, 0.35)",
              backgroundColor: "rgba(56, 189, 248, 0.1)",
              color: "#38BDF8",
              fontSize: "18px",
              fontWeight: 600,
            }}
          >
            <span>Ho Chi Minh City (GMT+7)</span>
          </div>
        </div>

        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "18px",
            maxWidth: "960px",
          }}
        >
          <span
            style={{
              fontSize: "64px",
              fontWeight: 700,
              letterSpacing: "-0.03em",
              lineHeight: 1.1,
              color: "#F3F6FA",
            }}
          >
            Nguyen Tan Tai
          </span>
          <span
            style={{
              fontSize: "34px",
              fontWeight: 600,
              lineHeight: 1.25,
              color: "#38BDF8",
            }}
          >
            Full-Stack & AI-Native Product Engineer
          </span>
          <span
            style={{
              fontSize: "24px",
              lineHeight: 1.45,
              color: "#C2CCD9",
            }}
          >
            Hardening AI-Generated Codebases · 0-to-1 Production SaaS · Webhooks & PostgreSQL
          </span>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            width: "100%",
            paddingTop: "24px",
            borderTop: "1px solid rgba(255, 255, 255, 0.16)",
            fontSize: "20px",
            color: "#A3B1C4",
          }}
        >
          <span>ChotMau SaaS · Next.js · TypeScript · PostgreSQL</span>
          <span style={{ color: "#10B981", fontWeight: 600 }}>
            Open to Remote & Product Contracts
          </span>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
