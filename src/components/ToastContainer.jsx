import React from 'react'
import { useStore } from '../context/StoreContext'

export default function ToastContainer() {
  const { toasts } = useStore()
  return (
    <div className="toast-container" aria-live="polite">
      {toasts.map(t => (
        <div key={t.id} className="toast">{t.msg}</div>
      ))}
    </div>
  )
}
