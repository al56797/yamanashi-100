import { ImageResponse } from "next/og";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

export default function yamanashi100Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          background: "linear-gradient(180deg, #166534 0%, #14532d 100%)",
        }}
      >
        <svg width="130" height="110" viewBox="0 0 130 110">
          {/* 奥の富士山 */}
          <polygon points="65,12 115,85 15,85" fill="#3b82f6" />
          {/* 富士山の雪化粧 */}
          <polygon points="65,12 81,36 73,33 65,40 57,33 49,36" fill="#ffffff" />
          {/* 手前の山並み */}
          <polygon points="35,45 75,95 -5,95" fill="#22c55e" />
          <polygon points="95,42 135,95 55,95" fill="#16a34a" />
        </svg>
        <div
          style={{
            color: "#ffffff",
            fontSize: "20px",
            fontWeight: "bold",
            marginTop: "-4px",
            letterSpacing: "2px",
          }}
        >
          山梨百名山
        </div>
      </div>
    ),
    { ...size }
  );
}
