"use client"

import { useState } from "react"

export default function CookieBanner() {
  const [dismissed, setDismissed] = useState(false)

  if (dismissed) return null

  return (
    <div className="cookie-banner" role="none">
      <p>We use cookies for better experience. By continuing, you agree to our policies.</p>

      <div className="cookie-buttons">
        <button
          className="cookie-btn"
          onClick={() => setDismissed(true)}
          style={{ backgroundColor: "#6b5b95", color: "#c0c0c0" }}
        >
          Accept All
        </button>

        <button
          className="cookie-btn"
          onClick={() => setDismissed(true)}
          style={{ backgroundColor: "#fff", color: "#a9a9a9", borderColor: "#d3d3d3" }}
        >
          Decline
        </button>
      </div>
    </div>
  )
}
