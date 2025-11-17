"use client"

import { useState, useEffect } from "react"

interface ImageLightboxProps {
  images: string[]
  initialIndex: number
  onClose: () => void
}

export default function ImageLightbox({ images, initialIndex, onClose }: ImageLightboxProps) {
  const [currentIndex, setCurrentIndex] = useState(initialIndex)

  useEffect(() => {
    const handleKeyPress = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose()
    }
  }, [onClose])

  const nextImage = () => {
    setCurrentIndex((prev) => (prev + 1) % images.length)
  }

  const prevImage = () => {
    setCurrentIndex((prev) => (prev - 1 + images.length) % images.length)
  }

  return (
    <div
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        backgroundColor: "rgba(0, 0, 0, 0.2)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        zIndex: 2000,
      }}
      onClick={onClose}
      role="none"
    >
      <div
        style={{
          position: "relative",
          width: "90%",
          maxWidth: "800px",
        }}
        onClick={(e) => e.stopPropagation()}
      >
        <img
          src={images[currentIndex] || "/placeholder.svg"}
          alt=""
          style={{
            width: "100%",
            height: "auto",
            display: "block",
          }}
        />

        {/* Navigation Buttons */}
        <button
          onClick={prevImage}
          style={{
            position: "absolute",
            left: "-50px",
            top: "50%",
            transform: "translateY(-50%)",
            background: "none",
            border: "none",
            fontSize: "30px",
            color: "#a9a9a9",
            cursor: "pointer",
          }}
        >
          ←
        </button>

        <button
          onClick={nextImage}
          style={{
            position: "absolute",
            right: "-50px",
            top: "50%",
            transform: "translateY(-50%)",
            background: "none",
            border: "none",
            fontSize: "30px",
            color: "#a9a9a9",
            cursor: "pointer",
          }}
        >
          →
        </button>

        {/* Close Button */}
        <button
          onClick={onClose}
          style={{
            position: "absolute",
            top: "-40px",
            right: "0",
            background: "none",
            border: "none",
            fontSize: "24px",
            color: "#a9a9a9",
            cursor: "pointer",
          }}
        >
          ✕
        </button>

        {/* Image Counter */}
        <div
          style={{
            position: "absolute",
            bottom: "10px",
            left: "10px",
            backgroundColor: "rgba(0, 0, 0, 0.3)",
            color: "#c0c0c0",
            padding: "4px 8px",
            fontSize: "10px",
          }}
        >
          {currentIndex + 1} / {images.length}
        </div>
      </div>
    </div>
  )
}
