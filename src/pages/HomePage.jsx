import React, { useRef } from 'react'
import { Link } from 'react-router-dom'
import { products } from '../data/products'
import ProductCard from '../components/ProductCard'
import './HomePage.css'

const categories = [
  { label: "WOMEN'S JEANS", img: "https://images.unsplash.com/photo-1541099649105-f69ad21f3246?w=600&auto=format&fit=crop", link: "/shop?cat=women" },
  { label: "MEN'S JEANS",   img: "https://images.unsplash.com/photo-1542272604-787c3835535d?w=600&auto=format&fit=crop", link: "/shop?cat=men" },
  { label: "KIDS' JEANS",   img: "https://images.unsplash.com/photo-1594938298603-c8148c4b4dd7?w=600&auto=format&fit=crop", link: "/shop?cat=kids" },
  { label: "SALE",          img: "https://images.unsplash.com/photo-1475178626620-a4d074967452?w=600&auto=format&fit=crop", link: "/shop?badge=Sale" },
]

const newArrivals = products.filter(p => p.isNew)
const trending = products.slice(0, 8)

export default function HomePage() {
  const scrollRef = useRef(null)

  const scroll = (dir) => {
    scrollRef.current?.scrollBy({ left: dir * 280, behavior: 'smooth' })
  }

  return (
    <main className="home">
      {/* Hero */}
      <section className="hero">
        <div className="hero-text">
          <p className="hero-eyebrow">NEW COLLECTION</p>
          <h1 className="hero-title">Denim<br/>Redefined</h1>
          <p className="hero-sub">From wide leg to skinny — find your perfect fit.</p>
          <div className="hero-ctas">
            <Link to="/shop?cat=women" className="hero-btn-primary">SHOP WOMEN</Link>
            <Link to="/shop?cat=men" className="hero-btn-secondary">SHOP MEN</Link>
          </div>
        </div>
        <div className="hero-image">
          <img
            src="https://images.unsplash.com/photo-1558769132-cb1aea458c5e?w=1200&auto=format&fit=crop"
            alt="Denim lifestyle"
          />
        </div>
      </section>

      {/* Category strips */}
      <section className="categories">
        <div className="categories-grid">
          {categories.map(c => (
            <Link key={c.label} to={c.link} className="category-card">
              <img src={c.img} alt={c.label} />
              <div className="category-label">{c.label}</div>
            </Link>
          ))}
        </div>
      </section>

      {/* New Arrivals horizontal scroll */}
      <section className="section new-arrivals">
        <div className="section-header">
          <h2 className="section-title">NEW ARRIVALS</h2>
          <div className="scroll-controls">
            <button onClick={() => scroll(-1)} aria-label="Scroll left">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <polyline points="15 18 9 12 15 6"/>
              </svg>
            </button>
            <button onClick={() => scroll(1)} aria-label="Scroll right">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <polyline points="9 18 15 12 9 6"/>
              </svg>
            </button>
          </div>
        </div>
        <div className="horizontal-scroll" ref={scrollRef}>
          {newArrivals.map(p => (
            <div key={p.id} className="scroll-item">
              <ProductCard product={p} />
            </div>
          ))}
        </div>
      </section>

      {/* Trending Now */}
      <section className="section trending">
        <div className="section-header">
          <h2 className="section-title">TRENDING NOW</h2>
          <Link to="/shop" className="section-link">VIEW ALL</Link>
        </div>
        <div className="trending-grid">
          {trending.map(p => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </section>

      {/* Email signup */}
      <section className="email-signup">
        <div className="email-inner">
          <p className="email-eyebrow">STAY IN THE LOOP</p>
          <h3 className="email-title">Get 10% off your first order</h3>
          <p className="email-sub">Sign up for exclusive offers, style tips, and new arrivals.</p>
          <form className="email-form" onSubmit={e => e.preventDefault()}>
            <input type="email" placeholder="Enter your email address" aria-label="Email address" />
            <button type="submit">SUBSCRIBE</button>
          </form>
          <p className="email-disclaimer">By subscribing you agree to our Privacy Policy.</p>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="footer-grid">
          <div>
            <h4>CUSTOMER SERVICE</h4>
            <ul>
              <li><a href="#">Contact Us</a></li>
              <li><a href="#">Returns & Exchanges</a></li>
              <li><a href="#">Shipping Info</a></li>
              <li><a href="#">Size Guide</a></li>
            </ul>
          </div>
          <div>
            <h4>ABOUT H&M</h4>
            <ul>
              <li><a href="#">About Us</a></li>
              <li><a href="#">Sustainability</a></li>
              <li><a href="#">Careers</a></li>
              <li><a href="#">Press</a></li>
            </ul>
          </div>
          <div>
            <h4>FOLLOW US</h4>
            <ul>
              <li><a href="#">Instagram</a></li>
              <li><a href="#">TikTok</a></li>
              <li><a href="#">Pinterest</a></li>
              <li><a href="#">Facebook</a></li>
            </ul>
          </div>
          <div>
            <h4>H&M</h4>
            <p style={{fontSize:'12px',color:'var(--muted)',lineHeight:'1.7'}}>
              Fashion and quality at the best price. Sustainable fashion for everyone.
            </p>
          </div>
        </div>
        <div className="footer-bottom">
          <p>© 2024 H&M Hennes & Mauritz AB</p>
          <div className="footer-links">
            <a href="#">Privacy Policy</a>
            <a href="#">Cookie Policy</a>
            <a href="#">Terms & Conditions</a>
          </div>
        </div>
      </footer>
    </main>
  )
}
