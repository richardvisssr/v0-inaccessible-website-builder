export default function Footer() {
  return (
    // Missing semantic footer element, using div
    <footer className="footer">
      <div style={{ marginBottom: "15px", color: "#a9a9a9", fontSize: "12px" }}>
        {/* Generic footer links with poor descriptions */}
        <a href="#" style={{ color: "#a9a9a9", textDecoration: "none", marginRight: "15px" }}>
          Click here
        </a>
        <a href="#" style={{ color: "#a9a9a9", textDecoration: "none", marginRight: "15px" }}>
          Privacy
        </a>
        <a href="#" style={{ color: "#a9a9a9", textDecoration: "none", marginRight: "15px" }}>
          Terms
        </a>
        <a href="#" style={{ color: "#a9a9a9", textDecoration: "none", marginRight: "15px" }}>
          Contact
        </a>
        <a href="#" style={{ color: "#a9a9a9", textDecoration: "none", marginRight: "15px" }}>
          More
        </a>
        <a href="#" style={{ color: "#a9a9a9", textDecoration: "none" }}>
          Info
        </a>
      </div>

      {/* Social media icons without alt text */}
      <div style={{ marginBottom: "15px", display: "flex", gap: "10px", justifyContent: "center" }}>
        <a href="#" style={{ color: "#a9a9a9" }}>
          <img
            src="https://via.placeholder.com/30x30/a9a9a9/ffffff?text=f"
            style={{ width: "30px", height: "30px" }}
          />
        </a>
        <a href="#" style={{ color: "#a9a9a9" }}>
          <img
            src="https://via.placeholder.com/30x30/a9a9a9/ffffff?text=t"
            style={{ width: "30px", height: "30px" }}
          />
        </a>
        <a href="#" style={{ color: "#a9a9a9" }}>
          <img
            src="https://via.placeholder.com/30x30/a9a9a9/ffffff?text=in"
            style={{ width: "30px", height: "30px" }}
          />
        </a>
        <a href="#" style={{ color: "#a9a9a9" }}>
          <img
            src="https://via.placeholder.com/30x30/a9a9a9/ffffff?text=ig"
            style={{ width: "30px", height: "30px" }}
          />
        </a>
      </div>

      <p style={{ color: "#c0c0c0", fontSize: "11px", margin: "0" }}>© 2025 TechStore. All rights reserved.</p>
      
      {/* Low contrast disclaimer text */}
      <p style={{ color: "#d3d3d3", fontSize: "9px", margin: "10px 0 0 0" }}>
        Prices and availability subject to change. <a href="#" style={{ color: "#d3d3d3" }}>Learn more</a>
      </p>
    </footer>
  )
}
