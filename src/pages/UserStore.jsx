import React, { useEffect, useState } from 'react'
import ProductCard from './ProductCard'
import { getProducts } from '../utils/auth'
import './UserStore.css' 

export default function UserStore({ onAddToCart }) {
  const [products, setProducts] = useState([])
  // NEW: State for interactive searching and filtering
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('All')

  useEffect(() => {
    setProducts(getProducts())
  }, [])

  // NEW: Logic to filter products dynamically
  const filteredProducts = products.filter(p => {
    const matchesSearch = p.name.toLowerCase().includes(searchTerm.toLowerCase())
    // Assuming your product object has a 'category' property. 
    // If not, this check effectively gets skipped or acts as 'All'
    const matchesCategory = selectedCategory === 'All' || p.category === selectedCategory
    return matchesSearch && matchesCategory
  })

  // NEW: Categories for the filter buttons
  const categories = ['All', 'Fruits', 'Vegetables', 'Dairy']

  return (
    <div className="userstore-page">
      
      {/* NEW: Top Announcement Bar */}
    {/* NEW: Top Announcement Bar */}
<div className="announcement-bar">
  {/* We apply the animation to this paragraph */}
  <p className="scrolling-text">
    Free Shipping on orders over 499! &nbsp;&nbsp;|&nbsp;&nbsp;  100% Organic Certified &nbsp;&nbsp;|&nbsp;&nbsp;  Farm Fresh to Your Door |&nbsp;&nbsp;  Get 20% off with code <strong>FRESH20</strong> |&nbsp;&nbsp; Support your Local Farmer
  </p>
</div>
      {/* ---------------- HERO CAROUSEL (EXISTING) ---------------- */}
      <div className="hero-carousel">
        <div className="carousel-slide slide1">
          <div className="carousel-text">
            <h1>Fresh. Organic. Delivered.</h1>
            <p>Premium fruits and vegetables picked just for you.</p>
          </div>
        </div>

        <div className="carousel-slide slide2">
          <div className="carousel-text">
            <h1>Eat Clean, Live Green</h1>
            <p>Healthy choices start here.</p>
          </div>
        </div>

        <div className="carousel-slide slide3">
          <div className="carousel-text">
            <h1>Farm Fresh • Daily Harvest</h1>
            <p>Quality that your family deserves.</p>
          </div>
        </div>
      </div>

    {/* Trust Indicators / Features Section */}
<div className="features-section">
  <div className="feature-item">
    <span className="feature-icon">
      {/* REPLACE EMOJI WITH IMG */}
      <img src="https://lh6.googleusercontent.com/proxy/QhxLgY8oELNJQNww_RBR1kAVAFJRzQykYvtXnnMoxxUA9K22tPY8y3EBvIIbpNwEXBM9g9MUgQhc3kLCMpo8n10aUGTR" alt="Organic Icon" />
    </span>
    <h3>Organic</h3>
    <p>100% Natural products</p>
  </div>

  <div className="feature-item">
    <span className="feature-icon">
      <img src="https://cdn-icons-png.flaticon.com/512/2769/2769339.png" alt="Delivery Icon" />
    </span>
    <h3>Fast Delivery</h3>
    <p>Farm to table in 24hrs</p>
  </div>

  <div className="feature-item">
    <span className="feature-icon">
      <img src="https://img.freepik.com/free-vector/support-local-farmers-concept_23-2148587077.jpg" alt="Support Icon" />
    </span>
    <h3>Support your local Farmer</h3>
    <p>Sourced from local farmers</p>
  </div>
</div>

      {/* ---------------- INTRO SECTION (EXISTING) ---------------- */}
      <div className="store-intro">
        <h2>Shop Fresh & Healthy</h2>
        <p>Your daily dose of goodness delivered at your doorstep.</p>
      </div>

      {/* NEW: Search and Filter Bar */}
      <div className="store-controls">
        <div className="category-filters">
          {categories.map(cat => (
            <button 
              key={cat} 
              className={`filter-btn ${selectedCategory === cat ? 'active' : ''}`}
              onClick={() => setSelectedCategory(cat)}
            >
              {cat}
            </button>
          ))}
        </div>
        <div className="search-wrapper">
          <input 
            type="text" 
            placeholder="Search..." 
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
          <span className="search-icon"></span>
        </div>
      </div>

      {/* ---------------- PRODUCT GRID (EXISTING / UPDATED LOGIC) ---------------- */}
      <div className="product-grid">
        {filteredProducts.length > 0 ? (
          filteredProducts.map(p => (
            <ProductCard key={p.id} product={p} onAdd={onAddToCart} />
          ))
        ) : (
          <div className="no-results">
            <h3>No products found for "{searchTerm}"</h3>
            <p>Try checking your spelling or use a different keyword.</p>
          </div>
        )}
      </div>

      

    </div>
  )
}