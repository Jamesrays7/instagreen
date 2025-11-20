// src/App.jsx
import React, { useEffect, useState } from 'react'
import { Routes, Route, useLocation } from 'react-router-dom'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Login from './pages/Login'
import UserStore from './pages/UserStore'
import Cart from './pages/Cart'
import AdminDashboard from './pages/AdminDashboard'
import NotFound from './pages/NotFound'
import ProtectedRoute from './components/ProtectedRoute'
import UPIPayment from "./pages/UPIPayment";

import { initApp } from './utils/auth'
import { seedProducts } from './data/products'


initApp(seedProducts)

function ItemPopup({ product, onClose }) {
  if (!product) return null
  return (
    <div className="item-popup" role="status" aria-live="polite">
      <div className="item-popup-card">
        {/* Example thumbnail: replace the src below with product.image if available */}
        <img
          src={product.image || '/mnt/data/Screenshot 2025-11-20 150242.png'}
          alt={product.name}
          className="item-popup-img"
        />
        <div className="item-popup-body">
          <div className="item-popup-title">Added to cart</div>
          <div className="item-popup-name">{product.name}</div>
        </div>
        <button className="item-popup-close" onClick={onClose} aria-label="Close">×</button>
      </div>
    </div>
  )
}

export default function App() {
  const location = useLocation()
  const showNavbar = location.pathname !== "/login"
  const showFooter = location.pathname !== "/login"

  const [cartCount, setCartCount] = useState(0)
  const [popupProduct, setPopupProduct] = useState(null)
  const popupTimeoutRef = React.useRef(null)

  useEffect(() => {
    const c = JSON.parse(localStorage.getItem('instagreen_cart') || '[]')
    setCartCount(c.reduce((s, i) => s + (i.qty || 0), 0))

    function onStorage(e) {
      if (e.key === 'instagreen_cart') {
        const c2 = JSON.parse(e.newValue || '[]')
        setCartCount(c2.reduce((s, i) => s + (i.qty || 0), 0))
      }
    }
    window.addEventListener('storage', onStorage)
    return () => window.removeEventListener('storage', onStorage)
  }, [])

  function showPopup(product){
    // clear any existing timers
    if (popupTimeoutRef.current) {
      clearTimeout(popupTimeoutRef.current)
      popupTimeoutRef.current = null
    }

    setPopupProduct(product)

    // auto-hide after 1.8s
    popupTimeoutRef.current = setTimeout(() => {
      setPopupProduct(null)
      popupTimeoutRef.current = null
    }, 1800)
  }

  function closePopup(){
    if (popupTimeoutRef.current) {
      clearTimeout(popupTimeoutRef.current)
      popupTimeoutRef.current = null
    }
    setPopupProduct(null)
  }

  function addToCart(product){
    const cart = JSON.parse(localStorage.getItem('instagreen_cart') || '[]')
    const idx = cart.findIndex(c => c.id === product.id)
    if (idx === -1) cart.push({...product, qty: 1})
    else cart[idx].qty += 1
    localStorage.setItem('instagreen_cart', JSON.stringify(cart))
    setCartCount(cart.reduce((s, i) => s + (i.qty || 0), 0))

    // show the centered/small popup
    showPopup(product)
  }

  return (
    <>
      {showNavbar && <Navbar onCartCount={cartCount} />}

      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/" element={<ProtectedRoute><UserStore onAddToCart={addToCart} /></ProtectedRoute>} />
        <Route path="/cart" element={<ProtectedRoute><Cart /></ProtectedRoute>} />
        <Route path="/admin" element={<ProtectedRoute role="admin"><AdminDashboard /></ProtectedRoute>} />
        <Route path="/pay" element={<UPIPayment />} />

        <Route path="*" element={<NotFound />} />
      </Routes>

      {/* Item popup */}
      <ItemPopup product={popupProduct} onClose={closePopup} />

      {showFooter && <Footer />}
    </>
  )
}
