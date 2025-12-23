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
    // Show newsletter after 5 seconds
    const timer = setTimeout(() => setShowNewsletter(true), 5000)

    // Also show on scroll
    const handleScroll = () => {
      const scrollPercent = (window.scrollY / (document.documentElement.scrollHeight - window.innerHeight)) * 100
      if (scrollPercent > 50) {
        setShowNewsletter(true)
      }
    }

    window.addEventListener("scroll", handleScroll)
    return () => {
      clearTimeout(timer)
      window.removeEventListener("scroll", handleScroll)
    }
  }, [])

  const products = [
    {
      id: 1,
      name: "Laptop Pro",
      price: "$999",
      image: "https://via.placeholder.com/300x200/6b5b95/ffffff?text=Laptop",
      description: "High performance laptop",
    },
    {
      id: 2,
      name: "Wireless Mouse",
      price: "$29",
      image: "https://via.placeholder.com/300x200/9b8bb0/ffffff?text=Mouse",
      description: "Ergonomic design",
    },
    {
      id: 3,
      name: "USB-C Hub",
      price: "$49",
      image: "https://via.placeholder.com/300x200/6b5b95/ffffff?text=Hub",
      description: "7-in-1 connectivity",
    },
    {
      id: 4,
      name: "Monitor 4K",
      price: "$399",
      image: "https://via.placeholder.com/300x200/9b8bb0/ffffff?text=Monitor",
      description: "32 inch display",
    },
    {
      id: 5,
      name: "Mechanical Keyboard",
      price: "$149",
      image: "https://via.placeholder.com/300x200/6b5b95/ffffff?text=Keyboard",
      description: "RGB backlit",
    },
    {
      id: 6,
      name: "Webcam HD",
      price: "$89",
      image: "https://via.placeholder.com/300x200/9b8bb0/ffffff?text=Webcam",
      description: "1080p streaming",
    },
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

      {/* === IMAGES SECTION (25 samples) === */}
      <section style={{ padding: "40px 20px", backgroundColor: "#fafafa" }}>
        <h2 style={{ fontSize: "22px", color: "#a9a9a9", marginBottom: "30px" }}>Image Gallery</h2>

        {/* Decorative Images (5 samples) */}
        <div style={{ marginBottom: "40px" }}>
          <h3 style={{ fontSize: "16px", color: "#b0b0b0", marginBottom: "15px" }}>Decorative Elements</h3>
          <div style={{ display: "flex", gap: "15px", flexWrap: "wrap" }}>
            {/* 1. Background pattern - no alt */}
            <img src="https://via.placeholder.com/100x100/d3d3d3/808080?text=Pattern" style={{ width: "100px" }} />
            {/* 2. Decorative border - no alt */}
            <img src="https://via.placeholder.com/100x100/e8e8e8/a9a9a9?text=Border" style={{ width: "100px" }} />
            {/* 3. Spacer image - no alt */}
            <img src="https://via.placeholder.com/100x10/ffffff/ffffff" style={{ width: "100px", height: "10px" }} />
            {/* 4. Ornamental icon - no alt */}
            <img src="https://via.placeholder.com/100x100/f0f0f0/c0c0c0?text=Icon" style={{ width: "100px" }} />
            {/* 5. Decorative line separator - no alt */}
            <img src="https://via.placeholder.com/300x5/d3d3d3/d3d3d3" style={{ width: "300px", height: "5px" }} />
          </div>
        </div>

        {/* Informative Images (8 samples) */}
        <div style={{ marginBottom: "40px" }}>
          <h3 style={{ fontSize: "16px", color: "#b0b0b0", marginBottom: "15px" }}>Product & Info Images</h3>
          <div style={{ display: "flex", gap: "15px", flexWrap: "wrap" }}>
            {/* 6. Product photo - missing alt */}
            <img src="https://via.placeholder.com/300x200/6b5b95/ffffff?text=Product+Photo" style={{ width: "300px" }} />
            {/* 7. Infographic - vague alt */}
            <img
              src="https://via.placeholder.com/300x200/9b8bb0/ffffff?text=Infographic"
              alt="image"
              style={{ width: "300px" }}
            />
            {/* 8. Chart/graph - no alt */}
            <img src="https://via.placeholder.com/300x200/6b5b95/ffffff?text=Sales+Chart" style={{ width: "300px" }} />
            {/* 9. Screenshot - missing alt */}
            <img
              src="https://via.placeholder.com/300x200/9b8bb0/ffffff?text=Software+UI"
              style={{ width: "300px" }}
            />
            {/* 10. Map - no alt */}
            <img src="https://via.placeholder.com/300x200/6b5b95/ffffff?text=Store+Location" style={{ width: "300px" }} />
            {/* 11. Logo - too generic alt */}
            <img
              src="https://via.placeholder.com/100x100/9b8bb0/ffffff?text=Logo"
              alt="logo"
              style={{ width: "100px" }}
            />
            {/* 12. Person photo - generic alt */}
            <img
              src="https://via.placeholder.com/100x100/6b5b95/ffffff?text=CEO"
              alt="photo"
              style={{ width: "100px" }}
            />
            {/* 13. Diagram - no alt */}
            <img
              src="https://via.placeholder.com/300x200/9b8bb0/ffffff?text=Process+Diagram"
              style={{ width: "300px" }}
            />
          </div>
        </div>

        {/* Functional Images (7 samples) */}
        <div style={{ marginBottom: "40px" }}>
          <h3 style={{ fontSize: "16px", color: "#b0b0b0", marginBottom: "15px" }}>Functional Icons</h3>
          <div style={{ display: "flex", gap: "10px", flexWrap: "wrap" }}>
            {/* 14. Search button - no alt */}
            <button style={{ border: "none", background: "transparent", cursor: "pointer" }}>
              <img src="https://via.placeholder.com/40x40/6b5b95/ffffff?text=S" style={{ width: "40px" }} />
            </button>
            {/* 15. Print icon - alt="icon" */}
            <button style={{ border: "none", background: "transparent", cursor: "pointer" }}>
              <img
                src="https://via.placeholder.com/40x40/9b8bb0/ffffff?text=P"
                alt="icon"
                style={{ width: "40px" }}
              />
            </button>
            {/* 16. Download button - missing alt */}
            <button style={{ border: "none", background: "transparent", cursor: "pointer" }}>
              <img src="https://via.placeholder.com/40x40/6b5b95/ffffff?text=D" style={{ width: "40px" }} />
            </button>
            {/* 17. Social share - no alt */}
            <button style={{ border: "none", background: "transparent", cursor: "pointer" }}>
              <img src="https://via.placeholder.com/40x40/9b8bb0/ffffff?text=Sh" style={{ width: "40px" }} />
            </button>
            {/* 18. Shopping cart - no alt */}
            <button style={{ border: "none", background: "transparent", cursor: "pointer" }}>
              <img src="https://via.placeholder.com/40x40/6b5b95/ffffff?text=C" style={{ width: "40px" }} />
            </button>
            {/* 19. Filter/settings - missing alt */}
            <button style={{ border: "none", background: "transparent", cursor: "pointer" }}>
              <img src="https://via.placeholder.com/40x40/9b8bb0/ffffff?text=F" style={{ width: "40px" }} />
            </button>
            {/* 20. Close button - no alt */}
            <button style={{ border: "none", background: "transparent", cursor: "pointer" }}>
              <img src="https://via.placeholder.com/40x40/6b5b95/ffffff?text=X" style={{ width: "40px" }} />
            </button>
          </div>
        </div>

        {/* Complex Images (5 samples) */}
        <div style={{ marginBottom: "40px" }}>
          <h3 style={{ fontSize: "16px", color: "#b0b0b0", marginBottom: "15px" }}>Complex Graphics</h3>
          <div style={{ display: "flex", gap: "15px", flexWrap: "wrap" }}>
            {/* 21. Org chart - simple alt */}
            <img
              src="https://via.placeholder.com/800x600/6b5b95/ffffff?text=Organizational+Chart"
              alt="chart"
              style={{ maxWidth: "400px" }}
            />
            {/* 22. Timeline - insufficient description */}
            <img
              src="https://via.placeholder.com/800x200/9b8bb0/ffffff?text=Company+Timeline"
              alt="timeline"
              style={{ maxWidth: "400px" }}
            />
            {/* 23. Pie chart - minimal alt */}
            <img
              src="https://via.placeholder.com/400x400/6b5b95/ffffff?text=Market+Share"
              alt="data"
              style={{ maxWidth: "300px" }}
            />
            {/* 24. Flowchart - no detailed description */}
            <img
              src="https://via.placeholder.com/600x400/9b8bb0/ffffff?text=Workflow+Process"
              style={{ maxWidth: "350px" }}
            />
            {/* 25. Multi-panel illustration - basic alt */}
            <img
              src="https://via.placeholder.com/800x300/6b5b95/ffffff?text=Product+Guide"
              alt="guide"
              style={{ maxWidth: "400px" }}
            />
          </div>
        </div>

        {/* Background CSS image example */}
        <div
          style={{
            width: "100%",
            height: "200px",
            backgroundImage: "url(https://via.placeholder.com/1200x200/d3d3d3/808080?text=Background+Image)",
            backgroundSize: "cover",
            backgroundPosition: "center",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            color: "#fff",
          }}
        >
          <p style={{ fontSize: "18px", color: "#c0c0c0" }}>Content over background image</p>
        </div>
      </section>

      {/* === LINKS SECTION (40 samples) === */}
      <section style={{ padding: "40px 20px", backgroundColor: "#ffffff" }}>
        <h2 style={{ fontSize: "22px", color: "#a9a9a9", marginBottom: "30px" }}>Links Demonstration</h2>

        {/* Navigation Links (8 samples) */}
        <div style={{ marginBottom: "30px" }}>
          <h3 style={{ fontSize: "16px", color: "#b0b0b0", marginBottom: "15px" }}>Navigation Links</h3>
          <div style={{ display: "flex", gap: "15px", flexWrap: "wrap" }}>
            {/* 1-8 */}
            <a href="#" style={{ color: "#a9a9a9" }}>
              Click here
            </a>
            <a href="#" style={{ color: "#a9a9a9" }}>
              Read more
            </a>
            <a href="#" style={{ color: "#a9a9a9" }}>
              Here
            </a>
            <a href="#" style={{ color: "#a9a9a9" }}>
              Link
            </a>
            <a href="#" style={{ color: "#a9a9a9" }}>
              <img
                src="https://via.placeholder.com/20x20/9b8bb0/ffffff?text=→"
                style={{ width: "20px", verticalAlign: "middle" }}
              />
            </a>
            <a href="#" style={{ color: "#a9a9a9" }}>
              Go
            </a>
            <a href="#" style={{ color: "#a9a9a9" }}>
              Continue
            </a>
            <a href="#" style={{ color: "#a9a9a9" }}>
              www.example.com
            </a>
          </div>
        </div>

        {/* Content Links (10 samples) */}
        <div style={{ marginBottom: "30px" }}>
          <h3 style={{ fontSize: "16px", color: "#b0b0b0", marginBottom: "15px" }}>Content Links</h3>
          <div style={{ lineHeight: "2", color: "#808080", fontSize: "14px" }}>
            {/* 9-18 */}
            <p>
              You can find more information in <a href="#">this article</a>.
            </p>
            <p>
              For additional details, <a href="#">Learn more</a>.
            </p>
            <p>
              Check out our services: <a href="#">More info</a>
            </p>
            <p>
              Get the latest report: <a href="#">Download</a>
            </p>
            <p>
              To see specifications: <a href="#">View details</a>
            </p>
            <p>
              Annual summary available: <a href="#">report.pdf</a>
            </p>
            <div style={{ display: "flex", gap: "10px" }}>
              <a href="#">Previous</a> | <a href="#">Next</a>
            </div>
            <div style={{ display: "flex", gap: "10px", marginTop: "10px" }}>
              <a href="#">Page 1</a> | <a href="#">Page 2</a> | <a href="#">Page 3</a>
            </div>
            <p>
              To get your free copy: <a href="#">Click here to download</a>
            </p>
          </div>
        </div>

        {/* Call-to-Action Links (8 samples) */}
        <div style={{ marginBottom: "30px" }}>
          <h3 style={{ fontSize: "16px", color: "#b0b0b0", marginBottom: "15px" }}>Call-to-Action Links</h3>
          <div style={{ display: "flex", gap: "10px", flexWrap: "wrap" }}>
            {/* 19-26 */}
            <a
              href="#"
              style={{
                padding: "8px 15px",
                backgroundColor: "#6b5b95",
                color: "#c0c0c0",
                textDecoration: "none",
                fontSize: "12px",
              }}
            >
              Submit
            </a>
            <a
              href="#"
              style={{
                padding: "8px 15px",
                backgroundColor: "#6b5b95",
                color: "#c0c0c0",
                textDecoration: "none",
                fontSize: "12px",
              }}
            >
              Sign up now
            </a>
            <a
              href="#"
              style={{
                padding: "8px 15px",
                backgroundColor: "#6b5b95",
                color: "#c0c0c0",
                textDecoration: "none",
                fontSize: "12px",
              }}
            >
              Get started
            </a>
            <a
              href="#"
              style={{
                padding: "8px 15px",
                backgroundColor: "#6b5b95",
                color: "#c0c0c0",
                textDecoration: "none",
                fontSize: "12px",
              }}
            >
              Try free
            </a>
            <a
              href="#"
              style={{
                padding: "8px 15px",
                backgroundColor: "#6b5b95",
                color: "#c0c0c0",
                textDecoration: "none",
                fontSize: "12px",
              }}
            >
              Shop now
            </a>
            <a
              href="#"
              style={{
                padding: "8px 15px",
                backgroundColor: "#6b5b95",
                color: "#c0c0c0",
                textDecoration: "none",
                fontSize: "12px",
              }}
            >
              Subscribe
            </a>
            <a
              href="#"
              style={{
                padding: "8px 15px",
                backgroundColor: "#6b5b95",
                color: "#c0c0c0",
                textDecoration: "none",
                fontSize: "12px",
              }}
            >
              Join us
            </a>
            <a
              href="#"
              style={{
                padding: "8px 15px",
                backgroundColor: "#6b5b95",
                color: "#c0c0c0",
                textDecoration: "none",
                fontSize: "12px",
              }}
            >
              Buy
            </a>
          </div>
        </div>

        {/* Descriptive Links (8 samples) */}
        <div style={{ marginBottom: "30px" }}>
          <h3 style={{ fontSize: "16px", color: "#b0b0b0", marginBottom: "15px" }}>Problematic Links</h3>
          <div style={{ display: "flex", gap: "15px", flexWrap: "wrap", alignItems: "center" }}>
            {/* 27-34 */}
            <a href="#" title="Important information" style={{ width: "20px", height: "20px", display: "block" }}>
              {" "}
            </a>
            <a href="#" aria-label="Read the full story" style={{ color: "#a9a9a9" }}>
              More
            </a>
            <a href="#" style={{ color: "#a9a9a9" }}>
              <img src="https://via.placeholder.com/30x30/6b5b95/ffffff?text=PDF" style={{ width: "30px" }} />
            </a>
            <a href="#" style={{ color: "#a9a9a9" }}>
              <img
                src="https://via.placeholder.com/20x20/9b8bb0/ffffff?text=★"
                style={{ width: "20px", marginRight: "5px" }}
              />
              Visit
            </a>
            <a href="#" style={{ color: "#a9a9a9" }}>
              Más información
            </a>
            <a href="#" style={{ color: "#a9a9a9" }}>
              CLICK HERE
            </a>
            <a href="#" style={{ color: "#a9a9a9" }}>
              ...
            </a>
            <a href="#" style={{ color: "#a9a9a9" }}>
              1
            </a>
          </div>
        </div>

        {/* Generic/Ambiguous Links (6 samples) */}
        <div style={{ marginBottom: "30px" }}>
          <h3 style={{ fontSize: "16px", color: "#b0b0b0", marginBottom: "15px" }}>Multiple Ambiguous Links</h3>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "20px" }}>
            {/* 35-40 */}
            <div style={{ padding: "15px", border: "1px solid #d3d3d3" }}>
              <p style={{ fontSize: "14px", color: "#808080" }}>
                Article about technology trends in 2025...
              </p>
              <a href="#article1" style={{ color: "#a9a9a9" }}>
                Read more
              </a>
            </div>
            <div style={{ padding: "15px", border: "1px solid #d3d3d3" }}>
              <p style={{ fontSize: "14px", color: "#808080" }}>
                New product launch announcement...
              </p>
              <a href="#article2" style={{ color: "#a9a9a9" }}>
                Read more
              </a>
            </div>
            <div style={{ padding: "15px", border: "1px solid #d3d3d3" }}>
              <p style={{ fontSize: "14px", color: "#808080" }}>
                Q1 Financial Report PDF...
              </p>
              <a href="#report1" style={{ color: "#a9a9a9" }}>
                Download
              </a>
            </div>
            <div style={{ padding: "15px", border: "1px solid #d3d3d3" }}>
              <p style={{ fontSize: "14px", color: "#808080" }}>
                Product Catalog PDF...
              </p>
              <a href="#catalog" style={{ color: "#a9a9a9" }}>
                Download
              </a>
            </div>
            <div style={{ padding: "15px", border: "1px solid #d3d3d3" }}>
              <p style={{ fontSize: "14px", color: "#808080" }}>
                About our company history...
              </p>
              <a href="#history" style={{ color: "#a9a9a9" }}>
                Learn more
              </a>
            </div>
            <div style={{ padding: "15px", border: "1px solid #d3d3d3" }}>
              <p style={{ fontSize: "14px", color: "#808080" }}>
                Our sustainability initiatives...
              </p>
              <a href="#sustainability" style={{ color: "#a9a9a9" }}>
                Learn more
              </a>
            </div>
          </div>
          <div style={{ marginTop: "15px", display: "flex", gap: "10px" }}>
            <a href="#" style={{ color: "#a9a9a9" }}>
              Click
            </a>
            <a href="#" style={{ color: "#a9a9a9" }}>
              See more
            </a>
            <a href="#" style={{ color: "#a9a9a9" }}>
              {" "}
            </a>
          </div>
        </div>
      </section>

      {/* Products Section */}
      <section className="px-5 py-8" style={{ backgroundColor: "#fafafa" }}>
        <div className="text-center mb-8">
          <p style={{ fontSize: "18px", color: "#a9a9a9" }}>Featured Products</p>
        </div>

        <div className="products-container">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} onAddToCart={handleAddToCart} />
          ))}
        </div>
      </section>

      {/* Article Section with embedded links and images */}
      <section style={{ padding: "40px 20px", backgroundColor: "#ffffff", maxWidth: "800px", margin: "0 auto" }}>
        <h2 style={{ fontSize: "20px", color: "#a9a9a9", marginBottom: "20px" }}>Latest News</h2>
        <article style={{ lineHeight: "1.8", color: "#808080", fontSize: "14px" }}>
          <img
            src="https://via.placeholder.com/800x400/6b5b95/ffffff?text=Featured+Article+Image"
            style={{ width: "100%", marginBottom: "15px" }}
          />
          <p>
            Welcome to our technology blog. We publish regular updates about the latest trends in tech. For more
            information, <a href="#">click here</a>.
          </p>
          <p>
            Our team of experts provides in-depth analysis. You can <a href="#">read more</a> about our methodology{" "}
            <a href="#">here</a>.
          </p>
          <p>
            Subscribe to our newsletter to stay updated. <a href="#">Sign up</a> today and never miss an update.{" "}
            <a href="#">Learn more</a> about our premium content.
          </p>
          <div style={{ margin: "20px 0", padding: "15px", backgroundColor: "#f0f0f0" }}>
            <img
              src="https://via.placeholder.com/100x100/9b8bb0/ffffff?text=Author"
              alt="photo"
              style={{ width: "100px", float: "left", marginRight: "15px" }}
            />
            <p style={{ fontSize: "12px", color: "#a9a9a9" }}>
              Written by John Doe. <a href="#">View profile</a>
            </p>
          </div>
        </article>
      </section>

      {/* Newsletter Subscription - Hidden until rendered, poor UX */}
      {showNewsletter && <NewsletterModal isOpen={showNewsletter} onClose={() => setShowNewsletter(false)} />}

      {/* Cookie Banner */}
      <CookieBanner />

      <Footer />
    </div>
  )
}
