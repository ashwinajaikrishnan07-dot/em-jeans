import React, { useState, useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useStore } from '../context/StoreContext'
import './Header.css'

const fits = ['Skinny', 'Slim', 'Wide Leg', 'Straight', 'Bootcut', 'Mom']

export default function Header() {
  const { cartCount, setCartOpen } = useStore()
  const [scrolled, setScrolled] = useState(false)
  const navigate = useNavigate()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header className={`header${scrolled ? ' scrolled' : ''}`}>
      {/* Utility bar */}
      <div className="header-utility">
        <span>Free shipping on orders over $40</span>
        <div className="utility-links">
          <a href="#">Find a store</a>
          <a href="#">Help</a>
        </div>
      </div>

      {/* Main nav */}
      <div className="header-main">
        <nav className="header-nav-left">
          <Link to="/shop?cat=women">WOMEN</Link>
          <Link to="/shop?cat=men">MEN</Link>
          <Link to="/shop?cat=kids">KIDS</Link>
          <Link to="/shop?badge=Sale">SALE</Link>
        </nav>

        <Link to="/" className="header-logo">H&M</Link>

        <div className="header-icons">
          <button className="icon-btn" aria-label="Search" onClick={() => navigate('/shop')}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
              <circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>
            </svg>
          </button>
          <button className="icon-btn" aria-label="Wishlist">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
              <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
            </svg>
          </button>
          <button className="icon-btn cart-btn" aria-label="Shopping bag" onClick={() => setCartOpen(true)}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
              <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/>
              <line x1="3" y1="6" x2="21" y2="6"/>
              <path d="M16 10a4 4 0 0 1-8 0"/>
            </svg>
            {cartCount > 0 && <span className="cart-badge">{cartCount}</span>}
          </button>
        </div>
      </div>

      {/* Category tabs */}
      <nav className="header-tabs">
        {fits.map(f => (
          <Link key={f} to={`/shop?fit=${encodeURIComponent(f)}`} className="header-tab">
            {f.toUpperCase()}
          </Link>
        ))}
        <Link to="/shop?badge=New" className="header-tab tab-new">NEW ARRIVALS</Link>
      </nav>
    </header>
  )
}
