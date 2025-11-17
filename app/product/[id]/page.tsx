"use client"

import type React from "react"

import { useState } from "react"
import Header from "@/components/header"
import Footer from "@/components/footer"
import ImageLightbox from "@/components/image-lightbox"

export default function ProductDetailPage({ params }: { params: { id: string } }) {
  const [cart, setCart] = useState<any[]>([])
  const [quantity, setQuantity] = useState(1)
  const [selectedImage, setSelectedImage] = useState(0)
  const [lightboxOpen, setLightboxOpen] = useState(false)
  const [reviewName, setReviewName] = useState("")
  const [reviewRating, setReviewRating] = useState(3)
  const [reviewText, setReviewText] = useState("")

  const product = {
    id: Number.parseInt(params.id) || 1,
    name: "Laptop Pro",
    price: "$999",
    rating: 4.5,
    reviews: 128,
    description:
      "The ultimate laptop for professionals. High performance processor, stunning display, and all-day battery life.",
    longDescription:
      "This premium laptop features the latest technology designed for professionals who demand the best. With a powerful processor, ample RAM, and fast SSD storage, you can handle any task with ease. The vibrant 4K display brings your content to life, while the robust build quality ensures durability.",
    images: ["/laptop-front-view.jpg", "/laptop-side-view.jpg", "/laptop-keyboard-detail.jpg"],
    specs: {
      Processor: "Intel Core i9",
      RAM: "32GB DDR5",
      Storage: "1TB SSD",
      Display: "4K 15.6 inch",
      Battery: "18 hours",
    },
  }

  const existingReviews = [
    { name: "John D.", rating: 5, text: "Excellent product, highly recommend!", date: "2024-11-01" },
    { name: "Sarah M.", rating: 4, text: "Great laptop, very fast and reliable.", date: "2024-10-28" },
    { name: "Mike T.", rating: 4, text: "Good value for money.", date: "2024-10-25" },
  ]

  const handleAddToCart = () => {
    setCart([...cart, { ...product, quantity }])
  }

  const handleSubmitReview = (e: React.FormEvent) => {
    e.preventDefault()
    setReviewName("")
    setReviewRating(3)
    setReviewText("")
  }

  return (
    <div>
      <Header cartCount={cart.length} />

      <div style={{ padding: "20px", maxWidth: "1200px", margin: "0 auto" }}>
        {/* Product Details - Two Column Layout */}
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "30px", marginBottom: "40px" }}>
          {/* Left: Images */}
          <div>
            <div
              onClick={() => setLightboxOpen(true)}
              style={{ cursor: "pointer", marginBottom: "15px" }}
              role="button"
              tabIndex={0}
            >
              <img
                src={product.images[selectedImage] || "/placeholder.svg"}
                alt=""
                style={{ width: "100%", height: "400px", objectFit: "cover", backgroundColor: "#e8e8e8" }}
              />
            </div>

            <div style={{ display: "flex", gap: "10px", overflow: "x auto" }}>
              {product.images.map((img, idx) => (
                <img
                  key={idx}
                  src={img || "/placeholder.svg"}
                  alt=""
                  onClick={() => setSelectedImage(idx)}
                  style={{
                    width: "60px",
                    height: "60px",
                    objectFit: "cover",
                    cursor: "pointer",
                    border: selectedImage === idx ? "2px solid #6b5b95" : "none",
                    opacity: selectedImage === idx ? 1 : 0.6,
                  }}
                />
              ))}
            </div>
          </div>

          {/* Right: Product Info */}
          <div>
            <h1 style={{ fontSize: "24px", color: "#a9a9a9", margin: "0 0 10px 0", fontWeight: "normal" }}>
              {product.name}
            </h1>

            <div style={{ marginBottom: "15px", fontSize: "12px", color: "#b0b0b0" }}>
              Rating: {product.rating} stars ({product.reviews} reviews)
            </div>

            <div style={{ fontSize: "20px", color: "#a9a9a9", marginBottom: "15px", fontWeight: "bold" }}>
              {product.price}
            </div>

            <p style={{ fontSize: "13px", color: "#b0b0b0", marginBottom: "15px", lineHeight: "1.4" }}>
              {product.description}
            </p>

            {/* Quantity Selector - ACCESSIBILITY VIOLATIONS */}
            <div style={{ marginBottom: "15px", display: "flex", alignItems: "center", gap: "10px" }}>
              <label style={{ fontSize: "12px", color: "#a9a9a9" }}>Quantity:</label>

              <input
                type="number"
                value={quantity}
                onChange={(e) => setQuantity(Math.max(1, Number.parseInt(e.target.value) || 1))}
                min="1"
                max="10"
                style={{
                  width: "50px",
                  padding: "5px",
                  border: "1px solid #d3d3d3",
                  color: "#a9a9a9",
                  fontSize: "12px",
                }}
              />
            </div>

            <button
              onClick={handleAddToCart}
              style={{
                width: "100%",
                padding: "12px",
                backgroundColor: "#6b5b95",
                color: "#c0c0c0",
                border: "none",
                cursor: "pointer",
                fontSize: "14px",
                marginBottom: "20px",
              }}
            >
              Add to Cart
            </button>

            {/* Specifications */}
            <div style={{ borderTop: "1px solid #d3d3d3", paddingTop: "15px" }}>
              <p style={{ fontSize: "12px", color: "#a9a9a9", margin: "0 0 10px 0", fontWeight: "bold" }}>
                Specifications
              </p>

              <div style={{ fontSize: "11px", color: "#b0b0b0" }}>
                {Object.entries(product.specs).map(([key, value]) => (
                  <div
                    key={key}
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      marginBottom: "5px",
                      paddingBottom: "5px",
                      borderBottom: "1px solid #e8e8e8",
                    }}
                  >
                    <span style={{ color: "#a9a9a9", fontWeight: "bold" }}>{key}:</span>
                    <span>{value}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Lightbox Modal */}
        {lightboxOpen && (
          <ImageLightbox images={product.images} initialIndex={selectedImage} onClose={() => setLightboxOpen(false)} />
        )}

        {/* Reviews Section */}
        <div style={{ borderTop: "1px solid #d3d3d3", paddingTop: "30px", marginTop: "40px" }}>
          <p style={{ fontSize: "16px", color: "#a9a9a9", marginBottom: "20px", fontWeight: "normal" }}>
            Customer Reviews
          </p>

          {/* Review Form */}
          <div style={{ backgroundColor: "#fff", border: "1px solid #d3d3d3", padding: "15px", marginBottom: "20px" }}>
            <p style={{ fontSize: "12px", color: "#a9a9a9", margin: "0 0 10px 0" }}>Leave a Review</p>

            <form onSubmit={handleSubmitReview}>
              <div style={{ marginBottom: "10px" }}>
                <label style={{ fontSize: "11px", color: "#a9a9a9", display: "block", marginBottom: "3px" }}>
                  Name <span style={{ color: "#c0c0c0" }}>*</span>
                </label>
                <input
                  type="text"
                  value={reviewName}
                  onChange={(e) => setReviewName(e.target.value)}
                  placeholder="Your name"
                  style={{
                    width: "100%",
                    padding: "6px",
                    border: "1px solid #d3d3d3",
                    fontSize: "12px",
                    color: "#a9a9a9",
                    boxSizing: "border-box",
                  }}
                />
              </div>

              <div style={{ marginBottom: "10px" }}>
                <label style={{ fontSize: "11px", color: "#a9a9a9", display: "block", marginBottom: "3px" }}>
                  Rating:
                </label>
                <select
                  value={reviewRating}
                  onChange={(e) => setReviewRating(Number.parseInt(e.target.value))}
                  style={{
                    padding: "5px",
                    border: "1px solid #d3d3d3",
                    fontSize: "11px",
                    color: "#a9a9a9",
                  }}
                  aria-label=""
                >
                  <option value="1">1 - Poor</option>
                  <option value="2">2 - Fair</option>
                  <option value="3">3 - Good</option>
                  <option value="4">4 - Very Good</option>
                  <option value="5">5 - Excellent</option>
                </select>
              </div>

              <div style={{ marginBottom: "10px" }}>
                <label style={{ fontSize: "11px", color: "#a9a9a9", display: "block", marginBottom: "3px" }}>
                  Review:
                </label>
                <textarea
                  value={reviewText}
                  onChange={(e) => setReviewText(e.target.value)}
                  placeholder="Share your experience..."
                  rows={3}
                  style={{
                    width: "100%",
                    padding: "6px",
                    border: "1px solid #d3d3d3",
                    fontSize: "12px",
                    color: "#a9a9a9",
                    boxSizing: "border-box",
                  }}
                />
              </div>

              <button
                type="submit"
                style={{
                  padding: "6px 12px",
                  backgroundColor: "#6b5b95",
                  color: "#c0c0c0",
                  border: "none",
                  fontSize: "11px",
                  cursor: "pointer",
                }}
              >
                Submit Review
              </button>
            </form>
          </div>

          {/* Existing Reviews */}
          <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
            {existingReviews.map((review, idx) => (
              <div key={idx} style={{ backgroundColor: "#f9f9f9", border: "1px solid #e8e8e8", padding: "12px" }}>
                <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "5px" }}>
                  <p style={{ margin: "0", fontSize: "12px", color: "#a9a9a9", fontWeight: "bold" }}>{review.name}</p>
                  <p style={{ margin: "0", fontSize: "10px", color: "#b0b0b0" }}>{review.date}</p>
                </div>

                <p style={{ margin: "0 0 5px 0", fontSize: "11px", color: "#8b7b8b" }}>
                  Rating: {"★".repeat(review.rating)}
                  {"☆".repeat(5 - review.rating)}
                </p>

                <p style={{ margin: "0", fontSize: "12px", color: "#b0b0b0", lineHeight: "1.3" }}>{review.text}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      <Footer />
    </div>
  )
}
