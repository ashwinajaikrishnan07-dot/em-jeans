import React from 'react'
import { useStore } from '../context/StoreContext'
import './CartDrawer.css'

export default function CartDrawer() {
  const { cart, cartOpen, setCartOpen, removeFromCart, updateQty, cartSubtotal } = useStore()

  return (
    <>
      {cartOpen && <div className="cart-overlay" onClick={() => setCartOpen(false)} />}
      <aside className={`cart-drawer${cartOpen ? ' open' : ''}`} aria-label="Shopping bag">
        <div className="cart-header">
          <h2>MY BAG</h2>
          <button className="cart-close" onClick={() => setCartOpen(false)} aria-label="Close bag">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
              <line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>
            </svg>
          </button>
        </div>

        <div className="cart-body">
          {cart.length === 0 ? (
            <div className="cart-empty">
              <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="#ccc" strokeWidth="1.2">
                <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/>
                <line x1="3" y1="6" x2="21" y2="6"/>
                <path d="M16 10a4 4 0 0 1-8 0"/>
              </svg>
              <p>Your bag is empty</p>
              <button className="btn-primary" onClick={() => setCartOpen(false)}>CONTINUE SHOPPING</button>
            </div>
          ) : (
            <ul className="cart-items">
              {cart.map(item => (
                <li key={item.key} className="cart-item">
                  <img
                    src={item.product.images[0]}
                    alt={item.product.name}
                    className="cart-item-img"
                  />
                  <div className="cart-item-details">
                    <p className="cart-item-name">{item.product.name}</p>
                    <p className="cart-item-meta">
                      {item.color.name} · Size {item.size}
                    </p>
                    <div className="cart-item-row">
                      <div className="qty-control">
                        <button onClick={() => updateQty(item.key, -1)} aria-label="Decrease">−</button>
                        <span>{item.qty}</span>
                        <button onClick={() => updateQty(item.key, 1)} aria-label="Increase">+</button>
                      </div>
                      <span className="cart-item-price">
                        ${(item.product.price * item.qty).toFixed(2)}
                      </span>
                    </div>
                    <button className="cart-remove" onClick={() => removeFromCart(item.key)}>
                      Remove
                    </button>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        {cart.length > 0 && (
          <div className="cart-footer">
            <div className="cart-subtotal">
              <span>SUBTOTAL</span>
              <span>${cartSubtotal.toFixed(2)}</span>
            </div>
            <p className="cart-shipping-note">Shipping calculated at checkout</p>
            <button className="btn-primary btn-checkout">CONTINUE TO CHECKOUT</button>
            <button className="btn-secondary" onClick={() => setCartOpen(false)}>
              CONTINUE SHOPPING
            </button>
          </div>
        )}
      </aside>
    </>
  )
}
