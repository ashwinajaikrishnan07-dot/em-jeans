import React, { useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import { products } from '../data/products'
import { useStore } from '../context/StoreContext'
import ProductCard from '../components/ProductCard'
import './PDPPage.css'

const accordionData = [
  {
    title: 'Product Details',
    content: 'Made from premium stretch denim with a comfortable fit. Features five-pocket styling, zip fly with button closure, and belt loops. Machine washable. 98% Cotton, 2% Elastane.',
  },
  {
    title: 'Fit & Sizing',
    content: 'Model is 5\'9" and wears size S. This style runs true to size. For a relaxed fit, size up. For a more fitted look, size down.',
  },
  {
    title: 'Sustainability',
    content: 'Made using more sustainable cotton as part of our commitment to reducing environmental impact. Packaged in recycled materials.',
  },
  {
    title: 'Delivery & Returns',
    content: 'Free standard delivery on orders over $40. Express delivery available. Free returns within 30 days. Items must be unworn with tags attached.',
  },
]

export default function PDPPage() {
  const { id } = useParams()
  const product = products.find(p => p.id === Number(id))
  const { addToCart } = useStore()

  const [mainImg, setMainImg] = useState(0)
  const [selectedSize, setSelectedSize] = useState(null)
  const [selectedColor, setSelectedColor] = useState(0)
  const [qty, setQty] = useState(1)
  const [openAccordion, setOpenAccordion] = useState(0)
  const [sizeGuideOpen, setSizeGuideOpen] = useState(false)
  const [sizeError, setSizeError] = useState(false)

  if (!product) {
    return (
      <div style={{ padding: '80px 24px', textAlign: 'center' }}>
        <p>Product not found.</p>
        <Link to="/shop" style={{ textDecoration: 'underline' }}>Back to shop</Link>
      </div>
    )
  }

  const related = products.filter(p => p.fit === product.fit && p.id !== product.id).slice(0, 4)
  const isSale = product.badge === 'Sale'

  const handleAddToCart = () => {
    if (!selectedSize) { setSizeError(true); return }
    setSizeError(false)
    addToCart(product, selectedSize, product.colors[selectedColor], qty)
  }

  return (
    <main className="pdp">
      {/* Breadcrumb */}
      <nav className="breadcrumb">
        <Link to="/">Home</Link>
        <span>/</span>
        <Link to="/shop">Jeans</Link>
        <span>/</span>
        <span>{product.name}</span>
      </nav>

      <div className="pdp-layout">
        {/* Gallery */}
        <div className="pdp-gallery">
          <div className="gallery-thumbs">
            {product.images.map((img, i) => (
              <button
                key={i}
                className={`thumb${mainImg === i ? ' active' : ''}`}
                onClick={() => setMainImg(i)}
                aria-label={`View image ${i + 1}`}
              >
                <img src={img} alt={`${product.name} view ${i + 1}`} />
              </button>
            ))}
          </div>
          <div className="gallery-main">
            <img
              src={product.images[mainImg]}
              alt={product.name}
              className="main-image"
            />
            {product.badge && (
              <span className={`pdp-badge ${isSale ? 'badge-sale' : 'badge-new'}`}>
                {product.badge.toUpperCase()}
              </span>
            )}
          </div>
        </div>

        {/* Info panel */}
        <div className="pdp-info">
          <p className="pdp-fit">{product.fit} Fit · {product.category === 'men' ? "Men's" : "Women's"}</p>
          <h1 className="pdp-name">{product.name}</h1>

          {/* Rating */}
          <div className="pdp-rating">
            <div className="stars">
              {[1,2,3,4,5].map(i => (
                <svg key={i} width="13" height="13" viewBox="0 0 24 24"
                  fill={i <= Math.round(product.rating) ? '#222' : 'none'}
                  stroke="#222" strokeWidth="1.5">
                  <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>
                </svg>
              ))}
            </div>
            <span className="pdp-review-count">{product.reviewCount} reviews</span>
          </div>

          {/* Price */}
          <div className="pdp-price">
            {isSale ? (
              <>
                <span className="pdp-price-sale">${product.price.toFixed(2)}</span>
                <span className="pdp-price-original">${product.originalPrice.toFixed(2)}</span>
                <span className="pdp-save-tag">
                  SAVE ${(product.originalPrice - product.price).toFixed(2)}
                </span>
              </>
            ) : (
              <span className="pdp-price-regular">${product.price.toFixed(2)}</span>
            )}
          </div>

          {/* Color */}
          <div className="pdp-section">
            <p className="pdp-label">
              COLOR: <strong>{product.colors[selectedColor].name}</strong>
            </p>
            <div className="pdp-swatches">
              {product.colors.map((c, i) => (
                <button
                  key={c.name}
                  className={`pdp-swatch${selectedColor === i ? ' active' : ''}`}
                  style={{ background: c.hex }}
                  title={c.name}
                  onClick={() => { setSelectedColor(i); setMainImg(i % product.images.length) }}
                  aria-label={c.name}
                />
              ))}
            </div>
          </div>

          {/* Size */}
          <div className="pdp-section">
            <div className="pdp-size-header">
              <p className="pdp-label">SIZE</p>
              <button className="size-guide-btn" onClick={() => setSizeGuideOpen(true)}>
                SIZE GUIDE
              </button>
            </div>
            {sizeError && <p className="size-error">Please select a size</p>}
            <div className="pdp-sizes">
              {product.sizes.map(s => (
                <button
                  key={s}
                  className={`pdp-size-btn${selectedSize === s ? ' active' : ''}`}
                  onClick={() => { setSelectedSize(s); setSizeError(false) }}
                >
                  {s}
                </button>
              ))}
            </div>
          </div>

          {/* Quantity */}
          <div className="pdp-section">
            <p className="pdp-label">QUANTITY</p>
            <div className="pdp-qty">
              <button onClick={() => setQty(q => Math.max(1, q - 1))} aria-label="Decrease">−</button>
              <span>{qty}</span>
              <button onClick={() => setQty(q => q + 1)} aria-label="Increase">+</button>
            </div>
          </div>

          {/* Add to bag */}
          <button className="pdp-add-btn" onClick={handleAddToCart}>
            ADD TO BAG
          </button>

          {/* Accordion */}
          <div className="pdp-accordion">
            {accordionData.map((item, i) => (
              <div key={i} className="accordion-item">
                <button
                  className="accordion-trigger"
                  onClick={() => setOpenAccordion(openAccordion === i ? -1 : i)}
                  aria-expanded={openAccordion === i}
                >
                  <span>{item.title}</span>
                  <svg
                    width="14" height="14" viewBox="0 0 24 24"
                    fill="none" stroke="currentColor" strokeWidth="2"
                    style={{ transform: openAccordion === i ? 'rotate(180deg)' : 'none', transition: 'transform 0.2s' }}
                  >
                    <polyline points="6 9 12 15 18 9"/>
                  </svg>
                </button>
                {openAccordion === i && (
                  <div className="accordion-content">
                    <p>{item.content}</p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Related products */}
      {related.length > 0 && (
        <section className="pdp-related">
          <h2 className="section-title">YOU MAY ALSO LIKE</h2>
          <div className="related-grid">
            {related.map(p => <ProductCard key={p.id} product={p} />)}
          </div>
        </section>
      )}

      {/* Size guide modal */}
      {sizeGuideOpen && (
        <div className="modal-overlay" onClick={() => setSizeGuideOpen(false)}>
          <div className="modal-box" onClick={e => e.stopPropagation()}>
            <button className="modal-close" onClick={() => setSizeGuideOpen(false)} aria-label="Close">×</button>
            <h2 style={{ fontSize: '16px', fontWeight: 700, letterSpacing: '0.08em', marginBottom: '20px' }}>
              SIZE GUIDE
            </h2>
            <table className="size-table">
              <thead>
                <tr>
                  <th>SIZE</th><th>WAIST (in)</th><th>HIPS (in)</th><th>INSEAM (in)</th>
                </tr>
              </thead>
              <tbody>
                <tr><td>XS</td><td>24–25</td><td>34–35</td><td>30</td></tr>
                <tr><td>S</td><td>26–27</td><td>36–37</td><td>30</td></tr>
                <tr><td>M</td><td>28–29</td><td>38–39</td><td>30</td></tr>
                <tr><td>L</td><td>30–31</td><td>40–41</td><td>30</td></tr>
                <tr><td>XL</td><td>32–33</td><td>42–43</td><td>30</td></tr>
              </tbody>
            </table>
            <p style={{ fontSize: '12px', color: 'var(--muted)', marginTop: '16px' }}>
              Measurements are approximate. For the best fit, measure yourself and compare to the size chart.
            </p>
          </div>
        </div>
      )}
    </main>
  )
}
