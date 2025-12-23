"use client"

import { useState, useEffect } from "react"

export default function CookieBanner() {
  const [dismissed, setDismissed] = useState(false)

  useEffect(() => {
    // Show banner on page load - no announcement to screen readers
  }, [])

  if (dismissed) return null

  return (
    // ACCESSIBILITY ISSUES:
    // - No role="dialog" attribute
    // - No aria-label or aria-labelledby
    // - No aria-modal="true"
    // - Background content not marked aria-hidden
    // - No focus trap
    // - Doesn't announce itself to screen readers
    <div className="cookie-banner" role="none">
      <p>We use cookies for better experience. By continuing, you agree to our policies.</p>

      <div className="cookie-buttons">
        <button
          className="cookie-btn"
          onClick={() => setDismissed(true)}
          style={{ backgroundColor: "#6b5b95", color: "#c0c0c0" }}
          // Missing proper ARIA labels
        >
          Accept All
        </button>

        <button
          className="cookie-btn"
          onClick={() => setDismissed(true)}
          style={{ backgroundColor: "#fff", color: "#a9a9a9", borderColor: "#d3d3d3" }}
          // Missing proper ARIA labels
        >
          Reject All
        </button>

        <button
          className="cookie-btn"
          onClick={() => setDismissed(true)}
          style={{ backgroundColor: "#fff", color: "#a9a9a9", borderColor: "#d3d3d3" }}
          // Missing proper ARIA labels
        >
          Customize
        </button>
      </div>
    </div>
  )
}
