import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { CartProvider } from './context/CartContext'
import { SearchProvider } from './context/SearchContext'
import { Toaster } from 'react-hot-toast'
import './index.css'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <CartProvider>
      <SearchProvider>
        <App />
        <Toaster position="bottom-right" toastOptions={{ duration: 2000, style: { background: '#333', color: '#fff' } }} />
      </SearchProvider>
    </CartProvider>
  </StrictMode>,
)