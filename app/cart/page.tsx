"use client"

import { useState } from "react"
import Header from "@/components/header"
import Footer from "@/components/footer"
import Link from "next/link"

export default function CartPage() {
  const [cartItems, setCartItems] = useState<any[]>([
    { id: 1, name: "Laptop Pro", price: 999, quantity: 1 },
    { id: 2, name: "Wireless Mouse", price: 29, quantity: 2 },
  ])

  const [orderPlaced, setOrderPlaced] = useState(false)

  const total = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0)

  const handleRemoveItem = (id: number) => {
    setCartItems(cartItems.filter((item) => item.id !== id))
  }

  const handleUpdateQuantity = (id: number, newQuantity: number) => {
    if (newQuantity < 1) {
      handleRemoveItem(id)
    } else {
      setCartItems(cartItems.map((item) => (item.id === id ? { ...item, quantity: newQuantity } : item)))
    }
  }

  const handleCheckout = () => {
    setOrderPlaced(true)
  }

  if (orderPlaced) {
    return (
      <div>
        <Header cartCount={0} />
        <div style={{ padding: "40px 20px", textAlign: "center" }}>
          <p style={{ fontSize: "16px", color: "#a9a9a9" }}>Thank you for your order!</p>
          <Link href="/" style={{ color: "#a9a9a9", fontSize: "12px", textDecoration: "none" }}>
            Continue Shopping
          </Link>
        </div>
        <Footer />
      </div>
    )
  }

  return (
    <div>
      <Header cartCount={cartItems.length} />

      <div style={{ padding: "20px", maxWidth: "1000px", margin: "0 auto" }}>
        <p style={{ fontSize: "18px", color: "#a9a9a9", marginBottom: "20px" }}>Shopping Cart</p>

        {cartItems.length === 0 ? (
          <div style={{ textAlign: "center", padding: "40px" }}>
            <p style={{ color: "#a9a9a9", fontSize: "12px" }}>Your cart is empty</p>
            <Link href="/products" style={{ color: "#a9a9a9", fontSize: "12px" }}>
              Continue Shopping
            </Link>
          </div>
        ) : (
          <>
            {/* Cart Items Table - ACCESSIBILITY VIOLATIONS */}
            <table style={{ width: "100%", borderCollapse: "collapse", marginBottom: "20px" }}>
              <tr style={{ borderBottom: "1px solid #d3d3d3" }}>
                <th
                  style={{
                    textAlign: "left",
                    padding: "10px",
                    fontSize: "12px",
                    color: "#a9a9a9",
                    fontWeight: "normal",
                  }}
                >
                  Product
                </th>
                <th
                  style={{
                    textAlign: "left",
                    padding: "10px",
                    fontSize: "12px",
                    color: "#a9a9a9",
                    fontWeight: "normal",
                  }}
                >
                  Price
                </th>
                <th
                  style={{
                    textAlign: "left",
                    padding: "10px",
                    fontSize: "12px",
                    color: "#a9a9a9",
                    fontWeight: "normal",
                  }}
                >
                  Quantity
                </th>
                <th
                  style={{
                    textAlign: "left",
                    padding: "10px",
                    fontSize: "12px",
                    color: "#a9a9a9",
                    fontWeight: "normal",
                  }}
                >
                  Total
                </th>
                <th
                  style={{
                    textAlign: "left",
                    padding: "10px",
                    fontSize: "12px",
                    color: "#a9a9a9",
                    fontWeight: "normal",
                  }}
                >
                  Action
                </th>
              </tr>

              {cartItems.map((item) => (
                <tr key={item.id} style={{ borderBottom: "1px solid #e8e8e8" }}>
                  <td style={{ padding: "10px", fontSize: "12px", color: "#a9a9a9" }}>{item.name}</td>
                  <td style={{ padding: "10px", fontSize: "12px", color: "#a9a9a9" }}>${item.price}</td>
                  <td style={{ padding: "10px", fontSize: "12px", color: "#a9a9a9" }}>
                    <input
                      type="number"
                      value={item.quantity}
                      onChange={(e) => handleUpdateQuantity(item.id, Math.max(1, Number.parseInt(e.target.value) || 1))}
                      min="1"
                      max="99"
                      style={{
                        width: "40px",
                        padding: "4px",
                        fontSize: "11px",
                        border: "1px solid #d3d3d3",
                        color: "#a9a9a9",
                      }}
                    />
                  </td>
                  <td style={{ padding: "10px", fontSize: "12px", color: "#a9a9a9" }}>${item.price * item.quantity}</td>
                  <td style={{ padding: "10px" }}>
                    <button
                      onClick={() => handleRemoveItem(item.id)}
                      style={{
                        padding: "4px 8px",
                        fontSize: "10px",
                        backgroundColor: "#8b7b8b",
                        color: "#d3d3d3",
                        border: "none",
                        cursor: "pointer",
                      }}
                    >
                      Remove
                    </button>
                  </td>
                </tr>
              ))}
            </table>

            {/* Cart Summary */}
            <div style={{ textAlign: "right", marginBottom: "30px" }}>
              <p style={{ fontSize: "12px", color: "#a9a9a9", margin: "10px 0" }}>Subtotal: ${total}</p>
              <p style={{ fontSize: "11px", color: "#b0b0b0", margin: "5px 0" }}>Shipping: $0 (Free)</p>
              <p style={{ fontSize: "14px", color: "#a9a9a9", margin: "10px 0", fontWeight: "bold" }}>
                Total: ${total}
              </p>
            </div>

            {/* Checkout Form */}
            <div
              style={{ backgroundColor: "#fff", border: "1px solid #d3d3d3", padding: "20px", marginBottom: "20px" }}
            >
              <p style={{ fontSize: "13px", color: "#a9a9a9", marginBottom: "15px" }}>Billing Information</p>

              <form style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "12px" }}>
                <div>
                  <label style={{ fontSize: "11px", color: "#a9a9a9", display: "block", marginBottom: "3px" }}>
                    Full Name
                  </label>
                  <input
                    type="text"
                    placeholder="John Doe"
                    style={{
                      width: "100%",
                      padding: "8px",
                      border: "1px solid #d3d3d3",
                      fontSize: "12px",
                      color: "#a9a9a9",
                      boxSizing: "border-box",
                    }}
                  />
                </div>

                <div>
                  <label style={{ fontSize: "11px", color: "#a9a9a9", display: "block", marginBottom: "3px" }}>
                    Email
                  </label>
                  <input
                    type="text"
                    placeholder="john@example.com"
                    style={{
                      width: "100%",
                      padding: "8px",
                      border: "1px solid #d3d3d3",
                      fontSize: "12px",
                      color: "#a9a9a9",
                      boxSizing: "border-box",
                    }}
                  />
                </div>

                <div style={{ gridColumn: "1 / -1" }}>
                  <label style={{ fontSize: "11px", color: "#a9a9a9", display: "block", marginBottom: "3px" }}>
                    Address
                  </label>
                  <input
                    type="text"
                    placeholder="123 Main Street"
                    style={{
                      width: "100%",
                      padding: "8px",
                      border: "1px solid #d3d3d3",
                      fontSize: "12px",
                      color: "#a9a9a9",
                      boxSizing: "border-box",
                    }}
                  />
                </div>

                <div>
                  <label style={{ fontSize: "11px", color: "#a9a9a9", display: "block", marginBottom: "3px" }}>
                    City
                  </label>
                  <input
                    type="text"
                    placeholder="New York"
                    style={{
                      width: "100%",
                      padding: "8px",
                      border: "1px solid #d3d3d3",
                      fontSize: "12px",
                      color: "#a9a9a9",
                      boxSizing: "border-box",
                    }}
                  />
                </div>

                <div>
                  <label style={{ fontSize: "11px", color: "#a9a9a9", display: "block", marginBottom: "3px" }}>
                    ZIP Code
                  </label>
                  <input
                    type="text"
                    placeholder="10001"
                    style={{
                      width: "100%",
                      padding: "8px",
                      border: "1px solid #d3d3d3",
                      fontSize: "12px",
                      color: "#a9a9a9",
                      boxSizing: "border-box",
                    }}
                  />
                </div>

                {/* Credit Card Form - Extra violations */}
                <div
                  style={{
                    gridColumn: "1 / -1",
                    borderTop: "1px solid #d3d3d3",
                    paddingTop: "12px",
                    marginTop: "12px",
                  }}
                >
                  <p style={{ fontSize: "12px", color: "#a9a9a9", margin: "0 0 10px 0" }}>Payment Information</p>
                </div>

                <div style={{ gridColumn: "1 / -1" }}>
                  <label style={{ fontSize: "11px", color: "#a9a9a9", display: "block", marginBottom: "3px" }}>
                    Card Number
                  </label>
                  <input
                    type="text"
                    placeholder="1234 5678 9012 3456"
                    style={{
                      width: "100%",
                      padding: "8px",
                      border: "1px solid #d3d3d3",
                      fontSize: "12px",
                      color: "#a9a9a9",
                      boxSizing: "border-box",
                    }}
                  />
                </div>

                <div>
                  <label style={{ fontSize: "11px", color: "#a9a9a9", display: "block", marginBottom: "3px" }}>
                    Expiry Date
                  </label>
                  <input
                    type="text"
                    placeholder="MM/YY"
                    style={{
                      width: "100%",
                      padding: "8px",
                      border: "1px solid #d3d3d3",
                      fontSize: "12px",
                      color: "#a9a9a9",
                      boxSizing: "border-box",
                    }}
                  />
                </div>

                <div>
                  <label style={{ fontSize: "11px", color: "#a9a9a9", display: "block", marginBottom: "3px" }}>
                    CVV
                  </label>
                  <input
                    type="text"
                    placeholder="123"
                    style={{
                      width: "100%",
                      padding: "8px",
                      border: "1px solid #d3d3d3",
                      fontSize: "12px",
                      color: "#a9a9a9",
                      boxSizing: "border-box",
                    }}
                  />
                </div>
              </form>
            </div>

            {/* Checkout Button */}
            <button
              onClick={handleCheckout}
              style={{
                width: "100%",
                padding: "12px",
                backgroundColor: "#6b5b95",
                color: "#c0c0c0",
                border: "none",
                cursor: "pointer",
                fontSize: "14px",
              }}
            >
              Place Order
            </button>
          </>
        )}
      </div>

      <Footer />
    </div>
  )
}
