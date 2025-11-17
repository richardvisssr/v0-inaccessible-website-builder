"use client"

import { useState } from "react"

interface NewsletterModalProps {
  isOpen: boolean
  onClose: () => void
}

export default function NewsletterModal({ isOpen, onClose }: NewsletterModalProps) {
  const [email, setEmail] = useState("")

  if (!isOpen) return null

  return (
    <div className="modal-overlay active" onClick={onClose}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <button className="modal-close" onClick={onClose}>
          ✕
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
            onClose()
          }}
        >
          <div className="form-group">
            <label htmlFor="newsletter-email">
              Email Address<span className="required-asterisk">*</span>
            </label>

            <input
              id="newsletter-email"
              type="text"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email"
              style={{ color: "#a9a9a9", fontSize: "13px" }}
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
          >
            Subscribe
          </button>
        </form>
      </div>
    </div>
  )
}
