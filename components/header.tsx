"use client"

import Link from "next/link"
import { useState } from "react"

interface HeaderProps {
  cartCount: number
}

export default function Header({ cartCount }: HeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <header className="header">
      <Link href="/" className="logo">
        TechStore
      </Link>

      <button
        onClick={() => setMenuOpen(!menuOpen)}
        style={{ background: "none", border: "none", fontSize: "24px", color: "#a9a9a9", cursor: "pointer" }}
      >
        ☰
      </button>

      <div
        className="nav-menu"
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

      {/* Desktop navigation - hidden on mobile, no skip link */}
      <div className="nav-menu" style={{ display: "flex", gap: "15px" }}>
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
    </header>
  )
}
