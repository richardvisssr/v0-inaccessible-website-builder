"use client"

import { useState, useEffect } from "react"
import Header from "@/components/header"
import Footer from "@/components/footer"
import ProductCard from "@/components/product-card"
import CookieBanner from "@/components/cookie-banner"
import NewsletterModal from "@/components/newsletter-modal"

export default function HomePage() {
  const [showNewsletter, setShowNewsletter] = useState(false)
  const [cart, setCart] = useState<any[]>([])

  useEffect(() => {
    const timer = setTimeout(() => setShowNewsletter(true), 2000)
    return () => clearTimeout(timer)
  }, [])

  const products = [
    {
      id: 1,
      name: "Laptop Pro",
      price: "$999",
      image: "/modern-laptop.png",
      description: "High performance laptop",
    },
    {
      id: 2,
      name: "Wireless Mouse",
      price: "$29",
      image: "/wireless-mouse.png",
      description: "Ergonomic design",
    },
    { id: 3, name: "USB-C Hub", price: "$49", image: "/usb-hub.png", description: "7-in-1 connectivity" },
    { id: 4, name: "Monitor 4K", price: "$399", image: "/4k-monitor.jpg", description: "32 inch display" },
    {
      id: 5,
      name: "Mechanical Keyboard",
      price: "$149",
      image: "/mechanical-keyboard.png",
      description: "RGB backlit",
    },
    { id: 6, name: "Webcam HD", price: "$89", image: "/hd-webcam.jpg", description: "1080p streaming" },
  ]

  const handleAddToCart = (product: any) => {
    setCart([...cart, product])
    /* no user feedback when item is added to cart */
  }

  return (
    <div>
      <Header cartCount={cart.length} />

      {/* Hero Section - ACCESSIBILITY VIOLATIONS */}
      <div className="hero" role="none">
        <div className="hero-content">
          <h1>Welcome to TechStore</h1>
          <p>Find the best tech products at unbeatable prices</p>
          <button className="cta-button" aria-label="">
            Shop Now
          </button>
        </div>
      </div>

      {/* Products Section */}
      <section className="px-5 py-8">
        <div className="text-center mb-8">
          <p style={{ fontSize: "18px", color: "#a9a9a9" }}>Featured Products</p>
        </div>

        <div className="products-container">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} onAddToCart={handleAddToCart} />
          ))}
        </div>
      </section>

      {/* Newsletter Subscription - Hidden until rendered, poor UX */}
      {showNewsletter && <NewsletterModal isOpen={showNewsletter} onClose={() => setShowNewsletter(false)} />}

      {/* Cookie Banner */}
      <CookieBanner />

      <Footer />
    </div>
  )
}
