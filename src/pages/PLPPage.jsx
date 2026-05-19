import React, { useState, useMemo } from 'react'
import { useSearchParams } from 'react-router-dom'
import { products } from '../data/products'
import ProductCard from '../components/ProductCard'
import './PLPPage.css'

const fits = ['All', 'Skinny', 'Slim', 'Wide Leg', 'Straight', 'Bootcut', 'Mom']
const sizes = ['XS', 'S', 'M', 'L', 'XL']
const allColors = [...new Map(
  products.flatMap(p => p.colors).map(c => [c.name, c])
).values()]
const sortOptions = [
  { value: 'featured', label: 'Featured' },
  { value: 'price-asc', label: 'Price: Low to High' },
  { value: 'price-desc', label: 'Price: High to Low' },
  { value: 'newest', label: 'Newest' },
]

export default function PLPPage() {
  const [searchParams] = useSearchParams()
  const initFit = searchParams.get('fit') || 'All'
  const initCat = searchParams.get('cat') || ''
  const initBadge = searchParams.get('badge') || ''

  const [activeFit, setActiveFit] = useState(initFit)
  const [activeSizes, setActiveSizes] = useState([])
  const [activeColors, setActiveColors] = useState([])
  const [sort, setSort] = useState('featured')
  const [filtersOpen, setFiltersOpen] = useState(false)

  const toggleSize = (s) =>
    setActiveSizes(prev => prev.includes(s) ? prev.filter(x => x !== s) : [...prev, s])

  const toggleColor = (c) =>
    setActiveColors(prev => prev.includes(c) ? prev.filter(x => x !== c) : [...prev, c])

  const filtered = useMemo(() => {
    let list = [...products]
    if (initCat) list = list.filter(p => p.category === initCat)
    if (initBadge) list = list.filter(p => p.badge === initBadge)
    if (activeFit !== 'All') list = list.filter(p => p.fit === activeFit)
    if (activeSizes.length) list = list.filter(p => activeSizes.some(s => p.sizes.includes(s)))
    if (activeColors.length) list = list.filter(p => activeColors.some(c => p.colors.some(pc => pc.name === c)))
    if (sort === 'price-asc') list.sort((a, b) => a.price - b.price)
    else if (sort === 'price-desc') list.sort((a, b) => b.price - a.price)
    else if (sort === 'newest') list.sort((a, b) => (b.isNew ? 1 : 0) - (a.isNew ? 1 : 0))
    return list
  }, [activeFit, activeSizes, activeColors, sort, initCat, initBadge])

  const pageTitle = initBadge === 'Sale' ? 'SALE'
    : initBadge === 'New' ? 'NEW ARRIVALS'
    : initCat ? `${initCat.toUpperCase()}'S JEANS`
    : 'ALL JEANS'

  return (
    <main className="plp">
      {/* Page header */}
      <div className="plp-header">
        <h1 className="plp-title">{pageTitle}</h1>
        <p className="plp-count">{filtered.length} products</p>
      </div>

      {/* Fit tabs */}
      <div className="fit-tabs">
        {fits.map(f => (
          <button
            key={f}
            className={`fit-tab${activeFit === f ? ' active' : ''}`}
            onClick={() => setActiveFit(f)}
          >
            {f.toUpperCase()}
          </button>
        ))}
      </div>

      <div className="plp-body">
        {/* Sidebar filters */}
        <aside className={`plp-filters${filtersOpen ? ' open' : ''}`}>
          <div className="filter-section">
            <h3 className="filter-heading">SIZE</h3>
            <div className="size-pills">
              {sizes.map(s => (
                <button
                  key={s}
                  className={`size-pill${activeSizes.includes(s) ? ' active' : ''}`}
                  onClick={() => toggleSize(s)}
                >
                  {s}
                </button>
              ))}
            </div>
          </div>

          <div className="filter-section">
            <h3 className="filter-heading">COLOR</h3>
            <div className="color-filter-list">
              {allColors.map(c => (
                <button
                  key={c.name}
                  className={`color-filter-item${activeColors.includes(c.name) ? ' active' : ''}`}
                  onClick={() => toggleColor(c.name)}
                >
                  <span className="color-dot" style={{ background: c.hex }} />
                  <span>{c.name}</span>
                  {activeColors.includes(c.name) && (
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                      <polyline points="20 6 9 17 4 12"/>
                    </svg>
                  )}
                </button>
              ))}
            </div>
          </div>

          {(activeSizes.length > 0 || activeColors.length > 0) && (
            <button
              className="clear-filters"
              onClick={() => { setActiveSizes([]); setActiveColors([]) }}
            >
              CLEAR ALL FILTERS
            </button>
          )}
        </aside>

        {/* Product grid */}
        <div className="plp-main">
          <div className="plp-toolbar">
            <button className="filter-toggle" onClick={() => setFiltersOpen(o => !o)}>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <line x1="4" y1="6" x2="20" y2="6"/>
                <line x1="8" y1="12" x2="20" y2="12"/>
                <line x1="12" y1="18" x2="20" y2="18"/>
              </svg>
              FILTER
            </button>
            <div className="sort-wrap">
              <label htmlFor="sort-select">SORT BY</label>
              <select
                id="sort-select"
                value={sort}
                onChange={e => setSort(e.target.value)}
              >
                {sortOptions.map(o => (
                  <option key={o.value} value={o.value}>{o.label}</option>
                ))}
              </select>
            </div>
          </div>

          {filtered.length === 0 ? (
            <div className="plp-empty">
              <p>No products match your filters.</p>
              <button onClick={() => { setActiveFit('All'); setActiveSizes([]); setActiveColors([]) }}>
                CLEAR FILTERS
              </button>
            </div>
          ) : (
            <div className="product-grid">
              {filtered.map(p => <ProductCard key={p.id} product={p} />)}
            </div>
          )}
        </div>
      </div>
    </main>
  )
}
