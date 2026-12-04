import { useEffect, useState } from 'react'
import { ShopContext } from './shopContext'

const CART_KEY = 'pcmarket-cart-v1'

function readCart() {
  try {
    const stored = JSON.parse(localStorage.getItem(CART_KEY) || '[]')
    return Array.isArray(stored)
      ? stored.filter(
          (item) =>
            Number.isInteger(item.id) &&
            Number.isInteger(item.quantity) &&
            item.quantity > 0,
        )
      : []
  } catch {
    return []
  }
}

export function ShopProvider({ children }) {
  const [cart, setCart] = useState(readCart)

  useEffect(() => {
    try {
      localStorage.setItem(CART_KEY, JSON.stringify(cart))
    } catch {
      /* */
    }
  }, [cart])

  function addToCart(product) {
    if (!product.isAvailable) return
    setCart((current) => {
      const existing = current.find((item) => item.id === product.id)
      return existing
        ? current.map((item) =>
            item.id === product.id
              ? { ...item, quantity: item.quantity + 1 }
              : item,
          )
        : [...current, { id: product.id, quantity: 1 }]
    })
  }

  function updateQuantity(id, quantity) {
    setCart((current) =>
      current
        .map((item) => (item.id === id ? { ...item, quantity } : item))
        .filter((item) => item.quantity > 0),
    )
  }

  function removeFromCart(id) {
    setCart((current) => current.filter((item) => item.id !== id))
  }
  function clearCart() {
    setCart([])
  }

  const value = {
    cart,
    cartCount: cart.reduce((sum, item) => sum + item.quantity, 0),
    addToCart,
    updateQuantity,
    removeFromCart,
    clearCart,
  }
  return <ShopContext.Provider value={value}>{children}</ShopContext.Provider>
}
