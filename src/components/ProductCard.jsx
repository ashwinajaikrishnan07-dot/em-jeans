import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { useStore } from '../context/StoreContext'
import './ProductCard.css'

export default function ProductCard({ product }) {
  const { addToCart, toggleWishlist, isWishlisted } = useStore()
  const [activeColor, setActiveColor] = useState(0)
  const [hovered, setHovered] = useState(false)
  const wishlisted = isWishlisted(product.id)

  const handleQuickAdd = (e) => {
    e.preventDefault()
    e.stopPropagation()
    const size = product.sizes[0]
    const color = product.colors[activeColor]
    addToCart(product, size, color)
  }

  const isSale = product.badge === 'Sale'
  const isNew = product.badge === 'New'

  return (
    <div
      className="product-card"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <Link to={`/product/${product.id}`} className="card-image-wrap">
        <img
          src={product.images[activeColor % product.images.length]}
          alt={product.name}
          className="card-image"
          loading="lazy"
        />
        {/* Badge */}
        {product.badge && (
          <span className={`card-badge ${isSale ? 'badge-sale' : 'badge-new'}`}>
            {product.badge.toUpperCase()}
          </span>
        )}
        {/* Wishlist */}
        <button
          className={`card-wishlist${wishlisted ? ' active' : ''}`}
          onClick={(e) => { e.preventDefault(); toggleWishlist(product.id) }}
          aria-label="Add to wishlist"
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill={wishlisted ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="1.8">
            <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
          </svg>
        </button>
        {/* Quick add overlay */}
        <div className={`card-quick-add${hovered ? ' visible' : ''}`}>
          <button onClick={handleQuickAdd}>QUICK ADD</button>
        </div>
      </Link>

      <div className="card-info">
        {/* Color swatches */}
        <div className="card-swatches">
          {product.colors.map((c, i) => (
            <button
              key={c.name}
              className={`swatch${i === activeColor ? ' active' : ''}`}
              style={{ background: c.hex }}
              title={c.name}
              onClick={() => setActiveColor(i)}
              aria-label={c.name}
            />
          ))}
        </div>
        <Link to={`/product/${product.id}`}>
          <p className="card-name">{product.name}</p>
        </Link>
        <div className="card-price">
          {isSale ? (
            <>
              <span className="price-sale">${product.price.toFixed(2)}</span>
              <span className="price-original">${product.originalPrice.toFixed(2)}</span>
            </>
          ) : (
            <span className="price-regular">${product.price.toFixed(2)}</span>
          )}
        </div>
        <div className="card-rating">
          <Stars rating={product.rating} />
          <span className="review-count">({product.reviewCount})</span>
        </div>
      </div>
    </div>
  )
}

function Stars({ rating }) {
  return (
    <div className="stars" aria-label={`${rating} out of 5`}>
      {[1,2,3,4,5].map(i => (
        <svg key={i} width="11" height="11" viewBox="0 0 24 24"
          fill={i <= Math.round(rating) ? '#222' : 'none'}
          stroke="#222" strokeWidth="1.5">
          <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>
        </svg>
      ))}
    </div>
  )
}
