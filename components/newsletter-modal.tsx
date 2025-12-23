"use client"

import { useState, useEffect } from "react"

interface NewsletterModalProps {
  isOpen: boolean
  onClose: () => void
}

export default function NewsletterModal({ isOpen, onClose }: NewsletterModalProps) {
  const [email, setEmail] = useState("")

  useEffect(() => {
    // No announcement to screen readers when opened
    // No focus management
    // No keyboard trap
  }, [isOpen])

  if (!isOpen) return null

  return (
    // ACCESSIBILITY ISSUES:
    // - Missing role="dialog"
    // - No aria-labelledby or aria-label
    // - No aria-modal="true"
    // - No keyboard trap management
    // - Background content not marked aria-hidden
    // - No announcement to screen readers when opened
    <div className="modal-overlay active" onClick={onClose}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        {/* Close button without accessible name */}
        <button
          className="modal-close"
          onClick={onClose}
          // Missing aria-label - no accessible name
        >
          &times;
        </button>

        <h2 style={{ fontSize: "16px", color: "#a9a9a9", margin: "0 0 10px 0", fontWeight: "normal" }}>
          Subscribe to Our Newsletter
        </h2>

        <p style={{ fontSize: "12px", color: "#b0b0b0", margin: "0 0 15px 0" }}>
          Get exclusive deals and updates delivered to your inbox.
        </p>

        <form
          onSubmit={(e) => {
            e.preventDefault()
            // No validation or feedback
            onClose()
          }}
        >
          <div className="form-group">
            {/* Label exists but could be better associated */}
            <label htmlFor="newsletter-email" style={{ color: "#a9a9a9", fontSize: "12px" }}>
              Email Address<span className="required-asterisk">*</span>
            </label>

            <input
              id="newsletter-email"
              type="text" // Should be type="email" but intentionally wrong
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email"
              style={{ color: "#a9a9a9", fontSize: "13px" }}
              // Missing aria-required, aria-invalid, etc.
            />
          </div>

          <button
            type="submit"
            style={{
              width: "100%",
              padding: "8px",
              backgroundColor: "#6b5b95",
              color: "#c0c0c0",
              border: "none",
              cursor: "pointer",
              fontSize: "13px",
              marginTop: "10px",
            }}
            // Missing aria-label or better accessible name
          >
            Subscribe
          </button>
        </form>
      </div>
    </div>
  )
}
