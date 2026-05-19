import React from 'react'
import { Routes, Route } from 'react-router-dom'
import { StoreProvider } from './context/StoreContext'
import Header from './components/Header'
import CartDrawer from './components/CartDrawer'
import ToastContainer from './components/ToastContainer'
import HomePage from './pages/HomePage'
import PLPPage from './pages/PLPPage'
import PDPPage from './pages/PDPPage'

export default function App() {
  return (
    <StoreProvider>
      <Header />
      <CartDrawer />
      <ToastContainer />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/shop" element={<PLPPage />} />
        <Route path="/product/:id" element={<PDPPage />} />
      </Routes>
    </StoreProvider>
  )
}
