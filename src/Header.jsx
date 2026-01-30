import React, { useSyncExternalStore } from 'react'
import { Link, useNavigate } from 'react-router-dom'

// Custom hook to sync with localStorage
const useAuthStatus = () => {
  const subscribe = (callback) => {
    window.addEventListener('storage', callback)
    return () => window.removeEventListener('storage', callback)
  }
  const getSnapshot = () => localStorage.getItem('token')
  return useSyncExternalStore(subscribe, getSnapshot)
}

function Header() {
  const token = useAuthStatus()
  const isLoggedIn = !!token
  const navigate = useNavigate()

  const handleLogout = () => {
    localStorage.removeItem('token')
    window.dispatchEvent(new Event('storage'))
    navigate('/')
  }

  return (
    <header className="header">
      <Link to="/" className="logo-container">
        <img 
          className="logo-img" 
          src="https://fakestoreapi.com/img/61sbMiUnoGL._AC_UL640_QL65_ML3_.png" 
          alt="Logo" 
        />
        <span className="logo-text">AZONMART</span>
      </Link>
      
      <nav className="nav">
        <Link to="/" className="nav-link">Home</Link>
        <Link to="/about" className="nav-link">About</Link>
        <Link to="/support" className="nav-link">Support</Link>
        {isLoggedIn ? (
          <button onClick={handleLogout} className="nav-link signup-btn">Logout</button>
        ) : (
          <>
            <Link to="/login" className="nav-link">Login</Link>
            <Link to="/signup" className="nav-link signup-btn">Sign Up</Link>
          </>
        )}
      </nav>
    </header>
  )
}

export default Header