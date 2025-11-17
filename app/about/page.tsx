"use client"

import type React from "react"

import { useState } from "react"
import Header from "@/components/header"
import Footer from "@/components/footer"

export default function AboutPage() {
  const [cart, setCart] = useState<any[]>([])
  const [formSubmitted, setFormSubmitted] = useState(false)
  const [contactName, setContactName] = useState("")
  const [contactEmail, setContactEmail] = useState("")
  const [contactMessage, setContactMessage] = useState("")

  const teamMembers = [
    {
      name: "Alice Johnson",
      role: "CEO",
      image: "/professional-woman-ceo.png",
    },
    {
      name: "Bob Smith",
      role: "CTO",
      image: "/professional-man-cto.jpg",
    },
    {
      name: "Carol Williams",
      role: "Head of Sales",
      image: "/professional-woman-sales.jpg",
    },
    {
      name: "David Brown",
      role: "Lead Designer",
      image: "/professional-man-designer.jpg",
    },
  ]

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setFormSubmitted(true)
    setContactName("")
    setContactEmail("")
    setContactMessage("")
  }

  return (
    <div>
      <Header cartCount={cart.length} />

      {/* About Section */}
      <div style={{ padding: "40px 20px", backgroundColor: "#f0f0f0", textAlign: "center" }}>
        <p style={{ fontSize: "20px", color: "#a9a9a9", margin: "0 0 10px 0", fontWeight: "normal" }}>
          About TechStore
        </p>

        <p style={{ fontSize: "12px", color: "#b0b0b0", maxWidth: "600px", margin: "0 auto", lineHeight: "1.3" }}>
          TechStore is your go-to destination for premium technology products. We offer a wide range of laptops,
          peripherals, and accessories from the world's leading brands. Our mission is to provide the best quality
          products at competitive prices with exceptional customer service.
        </p>
      </div>

      {/* Team Section */}
      <div style={{ padding: "40px 20px", maxWidth: "1200px", margin: "0 auto" }}>
        <p style={{ fontSize: "18px", color: "#a9a9a9", marginBottom: "30px", textAlign: "center" }}>Our Team</p>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
            gap: "20px",
            marginBottom: "40px",
          }}
        >
          {teamMembers.map((member) => (
            <div key={member.name} style={{ textAlign: "center" }}>
              <img
                src={member.image || "/placeholder.svg"}
                alt=""
                style={{
                  width: "100%",
                  height: "200px",
                  objectFit: "cover",
                  backgroundColor: "#e8e8e8",
                  marginBottom: "10px",
                  borderRadius: "4px",
                }}
              />

              <p style={{ fontSize: "14px", color: "#a9a9a9", margin: "0 0 5px 0", fontWeight: "bold" }}>
                {member.name}
              </p>

              <p style={{ fontSize: "12px", color: "#b0b0b0", margin: "0" }}>{member.role}</p>
            </div>
          ))}
        </div>

        {/* Contact Form Section */}
        <div style={{ borderTop: "1px solid #d3d3d3", paddingTop: "40px" }}>
          <p style={{ fontSize: "16px", color: "#a9a9a9", marginBottom: "20px", textAlign: "center" }}>Get in Touch</p>

          {formSubmitted ? (
            <div style={{ textAlign: "center", padding: "20px" }}>
              <p style={{ fontSize: "12px", color: "#a9a9a9" }}>
                Thank you for your message. We'll get back to you soon!
              </p>
            </div>
          ) : (
            <form onSubmit={handleContactSubmit} style={{ maxWidth: "600px", margin: "0 auto" }}>
              <div style={{ marginBottom: "15px" }}>
                <label style={{ fontSize: "12px", color: "#a9a9a9", display: "block", marginBottom: "5px" }}>
                  Name <span style={{ color: "#c0c0c0" }}>*</span>
                </label>
                <input
                  type="text"
                  value={contactName}
                  onChange={(e) => setContactName(e.target.value)}
                  placeholder="Your Name"
                  style={{
                    width: "100%",
                    padding: "10px",
                    border: "1px solid #d3d3d3",
                    fontSize: "12px",
                    color: "#a9a9a9",
                    boxSizing: "border-box",
                  }}
                />
              </div>

              <div style={{ marginBottom: "15px" }}>
                <label style={{ fontSize: "12px", color: "#a9a9a9", display: "block", marginBottom: "5px" }}>
                  Email <span style={{ color: "#c0c0c0" }}>*</span>
                </label>
                <input
                  type="text"
                  value={contactEmail}
                  onChange={(e) => setContactEmail(e.target.value)}
                  placeholder="your@email.com"
                  style={{
                    width: "100%",
                    padding: "10px",
                    border: "1px solid #d3d3d3",
                    fontSize: "12px",
                    color: "#a9a9a9",
                    boxSizing: "border-box",
                  }}
                />
              </div>

              <div style={{ marginBottom: "15px" }}>
                <label style={{ fontSize: "12px", color: "#a9a9a9", display: "block", marginBottom: "5px" }}>
                  Message <span style={{ color: "#c0c0c0" }}>*</span>
                </label>
                <textarea
                  value={contactMessage}
                  onChange={(e) => setContactMessage(e.target.value)}
                  placeholder="Your message here..."
                  rows={5}
                  style={{
                    width: "100%",
                    padding: "10px",
                    border: "1px solid #d3d3d3",
                    fontSize: "12px",
                    color: "#a9a9a9",
                    boxSizing: "border-box",
                    fontFamily: "Arial, sans-serif",
                  }}
                />
              </div>

              <button
                type="submit"
                style={{
                  width: "100%",
                  padding: "10px",
                  backgroundColor: "#6b5b95",
                  color: "#c0c0c0",
                  border: "none",
                  cursor: "pointer",
                  fontSize: "13px",
                }}
              >
                Send Message
              </button>
            </form>
          )}
        </div>
      </div>

      <Footer />
    </div>
  )
}
