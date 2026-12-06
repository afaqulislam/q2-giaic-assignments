import { ImageResponse } from "next/og"

export const runtime = "edge"

// Image metadata
export const alt = "Afaq Studio - Professional Portfolio"
export const size = { width: 1200, height: 630 }
export const contentType = "image/png"

export default function OpenGraphImage() {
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
          background: "#000000",
          color: "#ffffff",
          fontFamily: "sans-serif",
        }}
      >
        {/* Brand mark - matches app/icon.svg */}
        <svg width="128" height="128" viewBox="0 0 32 32" fill="none">
          <rect width="32" height="32" rx="6" fill="#000000" />
          <path d="M16 6L6 11l10 5 10-5-10-5z" fill="#ffffff" />
          <path
            d="M6 21l10 5 10-5"
            stroke="#ffffff"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M6 16l10 5 10-5"
            stroke="#ffffff"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>

        <div
          style={{
            marginTop: 40,
            fontSize: 88,
            fontWeight: 700,
            letterSpacing: -2,
          }}
        >
          Afaq Studio
        </div>

        <div
          style={{
            marginTop: 24,
            fontSize: 36,
            color: "#a3a3a3",
            letterSpacing: 0.5,
          }}
        >
          Professional Portfolio &middot; Full-Stack Developer
        </div>

        <div
          style={{
            position: "absolute",
            bottom: 48,
            display: "flex",
            alignItems: "center",
            fontSize: 28,
            color: "#525252",
          }}
        >
          afaqulislam.vercel.app
        </div>
      </div>
    ),
    { ...size }
  )
}
