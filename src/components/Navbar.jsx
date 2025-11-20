import React from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { currentUser, logout } from '../utils/auth'

export default function Navbar({ onCartCount }) {
  const navigate = useNavigate()
  const user = currentUser()

  function handleLogout(){
    logout()
    navigate('/login')
  }

  return (
    <nav className="navbar full-width-navbar">
      <div className="brand">
        
        <div>
          <div>InstaGreen</div>
          <div className="small">Fresh fruits & vegetables</div>
        </div>
      </div>

      <div className="nav-actions">
        <Link to="/" className="btn secondary">Store</Link>

        {user?.role === 'admin' && (
          <Link to="/admin" className="btn secondary">Admin</Link>
        )}

        <Link to="/cart" className="btn secondary">
          Cart ({onCartCount || 0})
        </Link>

        {user ? (
          <>
            <div style={{
              padding:'6px 8px',
              borderRadius:8,
              background:'#f1fff3',
              fontWeight:700,
              color:'#2b7a3a'
            }}>
              {user.name}
            </div>
            <button className="btn" onClick={handleLogout}>Logout</button>
          </>
        ) : (
          <Link to="/login" className="btn">Login</Link>
        )}
      </div>
    </nav>
  )
}

