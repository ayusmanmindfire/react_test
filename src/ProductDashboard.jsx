import React, { useState, useEffect } from "react";

const MOCK_PRODUCTS = [
  {
    id: 1,
    name: "Wireless Headphones",
    price: 79.99,
    category: "Electronics",
    inStock: true,
    rating: 4.5,
  },
  {
    id: 2,
    name: "Running Shoes",
    price: 129.99,
    category: "Footwear",
    inStock: true,
    rating: 4.2,
  },
  {
    id: 3,
    name: "Coffee Maker",
    price: 49.99,
    category: "Kitchen",
    inStock: false,
    rating: 3.8,
  },
  {
    id: 4,
    name: "Yoga Mat",
    price: 29.99,
    category: "Fitness",
    inStock: true,
    rating: 4.7,
  },
  {
    id: 5,
    name: "Desk Lamp",
    price: 39.99,
    category: "Home",
    inStock: true,
    rating: 4.0,
  },
  {
    id: 6,
    name: "Bluetooth Speaker",
    price: 59.99,
    category: "Electronics",
    inStock: false,
    rating: 4.3,
  },
  {
    id: 7,
    name: "Water Bottle",
    price: 19.99,
    category: "Fitness",
    inStock: true,
    rating: 4.1,
  },
  {
    id: 8,
    name: "Backpack",
    price: 89.99,
    category: "Accessories",
    inStock: true,
    rating: 4.6,
  },
];

const CATEGORIES = [
  "All",
  "Electronics",
  "Footwear",
  "Kitchen",
  "Fitness",
  "Home",
  "Accessories",
];

const containerStyle = {
  maxWidth: 960,
  margin: "0 auto",
  padding: "40px 24px",
};
const titleStyle = {
  fontSize: 32,
  fontWeight: 700,
  background: "linear-gradient(135deg, #38bdf8, #818cf8)",
  WebkitBackgroundClip: "text",
  WebkitTextFillColor: "transparent",
  marginBottom: 8,
  textAlign: "center",
};
const subtitleStyle = {
  color: "#94a3b8",
  fontSize: 14,
  textAlign: "center",
  marginBottom: 30,
};
const cardStyle = {
  background: "#1e293b",
  borderRadius: 14,
  padding: 24,
  border: "1px solid #334155",
  cursor: "pointer",
};
const gridStyle = {
  display: "grid",
  gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))",
  gap: 20,
  marginBottom: 32,
};
const filterBarStyle = {
  display: "flex",
  gap: 10,
  flexWrap: "wrap",
  marginBottom: 24,
};
const inputStyle = {
  width: "95%",
  padding: "12px 20px",
  borderRadius: 12,
  border: "1px solid #334155",
  background: "#1e293b",
  color: "#e2e8f0",
  fontSize: 14,
  marginBottom: 20,
  outline: "none",
};
const summaryRowStyle = {
  display: "flex",
  gap: 16,
  marginBottom: 32,
  flexWrap: "wrap",
};
const summaryCardStyle = {
  flex: "1 1 180px",
  background: "linear-gradient(145deg, #1e293b, #1a2236)",
  borderRadius: 14,
  padding: "20px 24px",
  border: "1px solid #334155",
};
const cartSectionStyle = {
  marginTop: 40,
  background: "#1e293b",
  borderRadius: 14,
  padding: 28,
  border: "1px solid #334155",
};

function ProductDashboard() {
  const [products] = useState(MOCK_PRODUCTS);
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [cart, setCart] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [sortOrder, setSortOrder] = useState("none");
  const [notification, setNotification] = useState("");
  const [clickCount, setClickCount] = useState(0);
  const [timer, setTimer] = useState(0);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  //   FIxed timer
  useEffect(() => {
    const id = setInterval(() => {
      setTimer((t) => t + 1);
    }, 1000);

    return () => {
      clearInterval(id);
    };
  }, []);

  const handleSpecialClick = () => {
    setClickCount((prev) => {
      const newCount = prev + 1;
      setTimeout(() => {
        setNotification(`You clicked ${newCount} times!`);
      }, 1000);
      return newCount;
    });
  };

  const filteredProducts = products.filter((p) => {
    const matchesCat =
      selectedCategory === "All" || p.category === selectedCategory;
    const matchesSearch = p.name
      .toLowerCase()
      .includes(searchTerm.toLowerCase());
    return matchesCat && matchesSearch;
  });

  //   Fixed
  const sortedProducts = [...filteredProducts].sort((a, b) => {
    if (sortOrder === "lowToHigh") return a.price - b.price;
    if (sortOrder === "highToLow") return b.price - a.price;
    return 0;
  });

  const totalProducts = sortedProducts.length;
  const avg = sortedProducts.reduce((sum, p) => sum + p.price, 0) / sortedProducts.length;
  const averagePrice = avg ? avg : 0
    
  const inStockCount = sortedProducts.filter((p) => p.inStock).length;

  //   FIXED
  const addToCart = (product) => {
    if (!product.inStock) return;

    setCart((prevCart) => {
      const existing = prevCart.find((item) => item.id === product.id);
      if (existing) {
        return prevCart.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item,
        );
      }
      return [...prevCart, { ...product, quantity: 1 }];
    });

    setNotification(`Added ${product.name} to cart!`);
  };

  const updateQuantity = (productId, delta) => {
    setCart((prev) =>
      prev
        .map((item) =>
          item.id === productId
            ? { ...item, quantity: item.quantity + delta }
            : item,
        )
        .filter((item) => item.quantity > 0),
    );
  };

  // fixed
  const cartTotal = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0,
  );
  const tax = cartTotal * 0.1;
  const grandTotal = cartTotal + tax;

  const renderStars = (rating) => {
    const stars = [];
    for (let i = 1; i <= 5; i++) {
      stars.push(
        <span
          key={i}
          style={{ color: i <= rating ? "#facc15" : "#334155", fontSize: 14 }}
        >
          ★
        </span>,
      );
    }
    return stars;
  };

  // Fixed
  const handleContactSubmit = (e) => {
    e.preventDefault();
    console.log("Form submitted:", formData);
    setFormData({
        
    })
    setNotification("Message sent!");
    
  };

  //   Fixed
  const handleFormChange = (field, value) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  return (
    <div style={containerStyle}>
      <h1 style={titleStyle}>Product Dashboard</h1>
      <p style={subtitleStyle}>
        Browse & shop from our collection • Timer: {timer}s
      </p>

      {notification && (
        <div
          style={{
            background: "#334155",
            padding: "10px 16px",
            borderRadius: 8,
            marginBottom: 16,
            color: "#38bdf8",
            fontSize: 13,
            display: "flex",
            justifyContent: "space-between",
          }}
        >
          <span>{notification}</span>
          <button
            onClick={() => setNotification("")}
            style={{
              background: "none",
              border: "none",
              color: "#94a3b8",
              cursor: "pointer",
            }}
          >
            ✕
          </button>
        </div>
      )}

      <input
        type="text"
        placeholder="Search products…"
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
        style={inputStyle}
      />

      <div style={filterBarStyle}>
        {CATEGORIES.map((cat, index) => (
          <button
            key={index}
            onClick={() => setSelectedCategory(cat)}
            style={{
              padding: "8px 18px",
              borderRadius: 20,
              border: "none",
              cursor: "pointer",
              fontSize: 13,
              fontWeight: 500,
              background:
                cat === selectedCategory
                  ? "linear-gradient(135deg, #6366f1, #8b5cf6)"
                  : "#1e293b",
              color: cat === selectedCategory ? "#fff" : "#94a3b8",
            }}
          >
            {cat}
          </button>
        ))}
      </div>

      <div
        style={{
          display: "flex",
          gap: 16,
          marginBottom: 24,
          alignItems: "center",
          flexWrap: "wrap",
        }}
      >
        <select
          value={sortOrder}
          onChange={(e) => setSortOrder(e.target.value)}
          style={{
            padding: "6px 12px",
            borderRadius: 8,
            background: "#1e293b",
            color: "#e2e8f0",
            border: "1px solid #334155",
            fontSize: 13,
          }}
        >
          <option value="none">Sort: Default</option>
          <option value="lowToHigh">Price: Low → High</option>
          <option value="highToLow">Price: High → Low</option>
        </select>

        <button
          onClick={handleSpecialClick}
          style={{
            padding: "6px 14px",
            borderRadius: 8,
            background: "#6366f1",
            color: "#fff",
            border: "none",
            cursor: "pointer",
            fontSize: 13,
          }}
        >
          Clicked: {clickCount}
        </button>
      </div>

      <div style={summaryRowStyle}>
        <div style={summaryCardStyle}>
          <div
            style={{
              fontSize: 12,
              color: "#64748b",
              textTransform: "uppercase",
              letterSpacing: 1,
            }}
          >
            Total Products
          </div>
          <div style={{ fontSize: 26, fontWeight: 700 }}>{totalProducts}</div>
        </div>
        <div style={summaryCardStyle}>
          <div
            style={{
              fontSize: 12,
              color: "#64748b",
              textTransform: "uppercase",
              letterSpacing: 1,
            }}
          >
            Avg Price
          </div>
          <div style={{ fontSize: 26, fontWeight: 700 }}>
            ${averagePrice.toFixed(2)}
          </div>
        </div>
        <div style={summaryCardStyle}>
          <div
            style={{
              fontSize: 12,
              color: "#64748b",
              textTransform: "uppercase",
              letterSpacing: 1,
            }}
          >
            In Stock
          </div>
          <div style={{ fontSize: 26, fontWeight: 700 }}>{inStockCount}</div>
        </div>
      </div>

      {totalProducts && (
        <h3 style={{ color: "#94a3b8", fontSize: 14, marginBottom: 16 }}>
          Showing {totalProducts} products
        </h3>
      )}

      <div style={gridStyle}>
        {sortedProducts.map((product, index) => (
          <div
            key={index}
            style={cardStyle}
            onClick={() => addToCart(product)}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = "translateY(-4px)";
              e.currentTarget.style.boxShadow =
                "0 8px 30px rgba(99,102,241,0.15)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = "translateY(0)";
              e.currentTarget.style.boxShadow = "none";
            }}
          >
            <div style={{ fontSize: 17, fontWeight: 600, marginBottom: 6 }}>
              {product.name}
            </div>
            <div
              style={{
                fontSize: 12,
                color: "#818cf8",
                textTransform: "uppercase",
                letterSpacing: 0.8,
                marginBottom: 12,
              }}
            >
              {product.category}
            </div>
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                marginBottom: 8,
              }}
            >
              <span style={{ fontSize: 22, fontWeight: 700, color: "#38bdf8" }}>
                ${product.price}
              </span>
              <span
                style={{
                  fontSize: 11,
                  fontWeight: 600,
                  padding: "4px 10px",
                  borderRadius: 12,
                  background: product.inStock
                    ? "rgba(34,197,94,0.15)"
                    : "rgba(239,68,68,0.15)",
                  color: product.inStock ? "#22c55e" : "#ef4444",
                }}
              >
                {product.inStock ? "In Stock" : "Out of Stock"}
              </span>
            </div>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 6,
                marginTop: 8,
              }}
            >
              {renderStars(product.rating)}
              <span style={{ fontSize: 13, color: "#94a3b8" }}>
                {product.rating}
              </span>
            </div>
          </div>
        ))}
      </div>

      <div style={cartSectionStyle}>
        <h2 style={{ fontSize: 20, fontWeight: 600, marginBottom: 16 }}>
          🛒 Shopping Cart
        </h2>
        {cart.length === 0 ? (
          <p
            style={{
              textAlign: "center",
              color: "#64748b",
              padding: "24px 0",
              fontSize: 14,
            }}
          >
            Your cart is empty — click a product to add it.
          </p>
        ) : (
          <>
            {cart.map((item, index) => (
              <div
                key={index}
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  padding: "12px 0",
                  borderBottom: "1px solid #334155",
                }}
              >
                <span style={{ fontSize: 14, fontWeight: 500 }}>
                  {item.name} — ${item.price} × {item.quantity}
                </span>
                <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      updateQuantity(item.id, -1);
                    }}
                    style={{
                      width: 28,
                      height: 28,
                      borderRadius: "50%",
                      border: "1px solid #475569",
                      background: "transparent",
                      color: "#e2e8f0",
                      cursor: "pointer",
                      fontSize: 16,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                    }}
                  >
                    −
                  </button>
                  <span>{item.quantity}</span>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      updateQuantity(item.id, 1);
                    }}
                    style={{
                      width: 28,
                      height: 28,
                      borderRadius: "50%",
                      border: "1px solid #475569",
                      background: "transparent",
                      color: "#e2e8f0",
                      cursor: "pointer",
                      fontSize: 16,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                    }}
                  >
                    +
                  </button>
                </div>
              </div>
            ))}
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                marginTop: 16,
                fontSize: 14,
                color: "#94a3b8",
              }}
            >
              <span>Subtotal</span>
              <span>${cartTotal.toFixed(2)}</span>
            </div>
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                fontSize: 14,
                color: "#94a3b8",
              }}
            >
              <span>Tax (10%)</span>
              <span>${tax.toFixed(2)}</span>
            </div>
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                marginTop: 12,
                paddingTop: 12,
                borderTop: "2px solid #475569",
                fontSize: 18,
                fontWeight: 700,
              }}
            >
              <span>Grand Total</span>
              <span>${grandTotal.toFixed(2)}</span>
            </div>
          </>
        )}
      </div>

      <div
        style={{
          marginTop: 40,
          background: "#1e293b",
          borderRadius: 14,
          padding: 28,
          border: "1px solid #334155",
        }}
      >
        <h2 style={{ fontSize: 20, fontWeight: 600, marginBottom: 16 }}>
          📬 Contact Us
        </h2>
        <form onSubmit={handleContactSubmit}>
          <input
            type="text"
            placeholder="Your name"
            value={formData.name || ""}
            onChange={(e) => handleFormChange("name", e.target.value)}
            style={{ ...inputStyle, marginBottom: 12 }}
          />
          <input
            type="text"
            placeholder="Your email"
            value={formData.email || ""}
            onChange={(e) => handleFormChange("email", e.target.value)}
            style={{ ...inputStyle, marginBottom: 12 }}
          />
          <textarea
            placeholder="Your message"
            value={formData.message || ""}
            onChange={(e) => handleFormChange("message", e.target.value)}
            style={{ ...inputStyle, minHeight: 80, resize: "vertical" }}
          />
          <button
            type="submit"
            style={{
              padding: "10px 24px",
              borderRadius: 10,
              background: "linear-gradient(135deg, #6366f1, #8b5cf6)",
              color: "#fff",
              border: "none",
              cursor: "pointer",
              fontSize: 14,
              fontWeight: 600,
              marginTop: 12,
            }}
          >
            Send Message
          </button>
        </form>
      </div>
    </div>
  );
}

export default ProductDashboard;
