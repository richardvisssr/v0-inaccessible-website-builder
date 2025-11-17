"use client"

import { useState } from "react"
import Header from "@/components/header"
import Footer from "@/components/footer"
import ProductCard from "@/components/product-card"

export default function ProductsPage() {
  const [cart, setCart] = useState<any[]>([])
  const [sortBy, setSortBy] = useState("featured")
  const [filterCategory, setFilterCategory] = useState("all")

  const allProducts = [
    {
      id: 1,
      name: "Laptop Pro",
      price: "$999",
      image: "/modern-laptop.png",
      description: "High performance laptop",
      category: "computers",
    },
    {
      id: 2,
      name: "Wireless Mouse",
      price: "$29",
      image: "/wireless-mouse.png",
      description: "Ergonomic design",
      category: "peripherals",
    },
    {
      id: 3,
      name: "USB-C Hub",
      price: "$49",
      image: "/usb-hub.png",
      description: "7-in-1 connectivity",
      category: "accessories",
    },
    {
      id: 4,
      name: "Monitor 4K",
      price: "$399",
      image: "/4k-monitor.jpg",
      description: "32 inch display",
      category: "monitors",
    },
    {
      id: 5,
      name: "Mechanical Keyboard",
      price: "$149",
      image: "/mechanical-keyboard.png",
      description: "RGB backlit",
      category: "peripherals",
    },
    {
      id: 6,
      name: "Webcam HD",
      price: "$89",
      image: "/hd-webcam.jpg",
      description: "1080p streaming",
      category: "accessories",
    },
    {
      id: 7,
      name: "Gaming Headset",
      price: "$79",
      image: "/gaming-headset.png",
      description: "7.1 surround sound",
      category: "audio",
    },
    {
      id: 8,
      name: "SSD 1TB",
      price: "$129",
      image: "/ssd-hard-drive.jpg",
      description: "Fast NVMe storage",
      category: "storage",
    },
  ]

  const filteredProducts =
    filterCategory === "all" ? allProducts : allProducts.filter((p) => p.category === filterCategory)

  const handleAddToCart = (product: any) => {
    setCart([...cart, product])
  }

  return (
    <div>
      <Header cartCount={cart.length} />

      <div style={{ padding: "20px" }}>
        <p style={{ fontSize: "18px", color: "#a9a9a9", marginBottom: "20px" }}>All Products</p>

        <div style={{ display: "flex", gap: "20px", marginBottom: "20px", flexWrap: "wrap" }}>
          <div>
            <label style={{ fontSize: "12px", color: "#a9a9a9", display: "block", marginBottom: "5px" }}>
              Category:
            </label>
            <select
              value={filterCategory}
              onChange={(e) => setFilterCategory(e.target.value)}
              style={{
                padding: "6px",
                fontSize: "12px",
                color: "#a9a9a9",
                border: "1px solid #d3d3d3",
                backgroundColor: "#fff",
              }}
              aria-label=""
            >
              <option value="all">All Categories</option>
              <option value="computers">Computers</option>
              <option value="peripherals">Peripherals</option>
              <option value="monitors">Monitors</option>
              <option value="audio">Audio</option>
              <option value="storage">Storage</option>
              <option value="accessories">Accessories</option>
            </select>
          </div>

          <div>
            <label style={{ fontSize: "12px", color: "#a9a9a9", display: "block", marginBottom: "5px" }}>Sort:</label>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              style={{
                padding: "6px",
                fontSize: "12px",
                color: "#a9a9a9",
                border: "1px solid #d3d3d3",
                backgroundColor: "#fff",
              }}
              aria-label=""
            >
              <option value="featured">Featured</option>
              <option value="price-low">Price: Low to High</option>
              <option value="price-high">Price: High to Low</option>
              <option value="name">Name A-Z</option>
            </select>
          </div>
        </div>

        <div className="products-container">
          {filteredProducts.map((product) => (
            <ProductCard key={product.id} product={product} onAddToCart={handleAddToCart} />
          ))}
        </div>

        {filteredProducts.length === 0 && (
          <p style={{ color: "#a9a9a9", fontSize: "12px", textAlign: "center", padding: "40px 0" }}>
            No products found.
          </p>
        )}
      </div>

      <Footer />
    </div>
  )
}
