"use client"

interface ProductCardProps {
  product: {
    id: number
    name: string
    price: string
    image: string
    description: string
  }
  onAddToCart: (product: any) => void
}

export default function ProductCard({ product, onAddToCart }: ProductCardProps) {
  return (
    <div className="product-card">
      <img src={product.image || "/placeholder.svg"} alt="" className="product-image" />

      <div style={{ color: "#a9a9a9" }}>
        <div className="product-name">{product.name}</div>

        <div className="product-price">{product.price}</div>

        <p className="product-description">{product.description}</p>

        <button className="add-to-cart" onClick={() => onAddToCart(product)} aria-label="">
          Add to Cart
        </button>
      </div>
    </div>
  )
}
