"use client"

import Link from "next/link"
import { useState } from "react"

interface HeaderProps {
  cartCount: number
}

export default function Header({ cartCount }: HeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    // Missing role="banner", no skip navigation link
    <header className="header">
      {/* Logo with generic alt */}
      <Link href="/" className="logo" style={{ display: "flex", alignItems: "center", gap: "8px" }}>
        <img
          src="https://via.placeholder.com/40x40/6b5b95/ffffff?text=TS"
          alt="logo"
          style={{ width: "40px", height: "40px" }}
        />
        TechStore
      </Link>

      {/* Mobile menu button - no aria-label, no aria-expanded */}
      <button
        onClick={() => setMenuOpen(!menuOpen)}
        style={{
          background: "none",
          border: "none",
          fontSize: "24px",
          color: "#a9a9a9",
          cursor: "pointer",
          display: "none",
        }}
        className="mobile-menu-btn"
      >
        &#9776;
      </button>

      {/* Mobile navigation - poor accessibility */}
      <div
        className="nav-menu mobile-nav"
        style={{
          display: menuOpen ? "flex" : "none",
          flexDirection: "column",
          position: "absolute",
          top: "50px",
          right: "20px",
          backgroundColor: "#fff",
          border: "1px solid #d3d3d3",
          padding: "10px",
          gap: "5px",
          zIndex: 100,
        }}
      >
        <Link href="/products" className="nav-item">
          Products
        </Link>
        <Link href="/cart" className="nav-item">
          Cart ({cartCount})
        </Link>
        <Link href="/about" className="nav-item">
          About
        </Link>
      </div>

      {/* Desktop navigation - no semantic nav element, no list structure */}
      <div className="nav-menu desktop-nav" style={{ display: "flex", gap: "15px", alignItems: "center" }}>
        <Link href="/products" className="nav-item">
          Products
        </Link>
        <Link href="/cart" className="nav-item">
          Cart ({cartCount})
        </Link>
        <Link href="/about" className="nav-item">
          About
        </Link>
        {/* Icon-only link */}
        <Link href="/search" style={{ color: "#a9a9a9" }}>
          <img
            src="https://via.placeholder.com/24x24/a9a9a9/ffffff?text=S"
            style={{ width: "24px", verticalAlign: "middle" }}
          />
        </Link>
      </div>
    </header>
  )
}
