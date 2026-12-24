import { ImageResponse } from "next/og";
import { SITE_NAME } from "./seo";

export const alt = SITE_NAME;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", background: "#f9f9f9", color: "#293a46", borderBottom: "24px solid #f20a51" }}>
        <svg width="200" height="200" viewBox="0 0 32 32">
          <rect width="32" height="32" rx="7" fill="#f20a51" />
          <path d="M12.5 6.8v11.4a1 1 0 0 0 1.5.9l9.3-5.7a1 1 0 0 0 0-1.8L14 5.9a1 1 0 0 0-1.5.9z" fill="#ffffff" />
          <path d="M6.5 18.5v4a3.5 3.5 0 0 0 3.5 3.5h12a3.5 3.5 0 0 0 3.5-3.5v-4" fill="none" stroke="#ffc2d4" strokeWidth="2.6" strokeLinecap="round" />
        </svg>
        <div style={{ fontSize: 88, marginTop: 36 }}>{SITE_NAME}</div>
        <div style={{ fontSize: 40, marginTop: 12, color: "#666666" }}>Save video and audio files from a link</div>
      </div>
    ),
    size,
  );
}
