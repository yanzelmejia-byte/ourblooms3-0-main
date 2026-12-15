import { useEffect, useState } from 'react'
import { CartContext } from './cartContextValue.js'
import { useAuth } from './useAuth.js'

const GUEST_CART_KEY = 'ourblooms-cart:guest'

function getCartKey(userId) {
  return userId ? `ourblooms-cart:${userId}` : GUEST_CART_KEY
}

function readCart(key) {
  try {
    const parsed = JSON.parse(localStorage.getItem(key) ?? '[]')
    return Array.isArray(parsed) ? parsed : []
  } catch {
    return []
  }
}

export function CartProvider({ children }) {
  const { user } = useAuth()
  const cartKey = getCartKey(user?.id)
  const [carts, setCarts] = useState(() => ({ [cartKey]: readCart(cartKey) }))
  const cartItems = Object.hasOwn(carts, cartKey) ? carts[cartKey] : readCart(cartKey)

  useEffect(() => {
    try {
      localStorage.setItem(cartKey, JSON.stringify(cartItems))
    } catch {
      // The cart remains usable for this session if browser storage is unavailable.
    }
  }, [cartItems, cartKey])

  function updateItems(updater) {
    setCarts((current) => {
      const currentItems = Object.hasOwn(current, cartKey) ? current[cartKey] : readCart(cartKey)
      return { ...current, [cartKey]: updater(currentItems) }
    })
  }

  function addToCart(product) {
    updateItems((items) => {
      const existing = items.find((item) => item.id === product.id)
      if (existing) {
        return items.map((item) => item.id === product.id
          ? { ...item, quantity: item.quantity + 1 }
          : item)
      }
      return [...items, {
        id: product.id,
        name: product.name,
        price: Number(product.price),
        image_url: product.image_url,
        quantity: 1,
      }]
    })
  }

  function removeFromCart(id) {
    updateItems((items) => items.filter((item) => item.id !== id))
  }

  function updateQuantity(id, quantity) {
    const nextQuantity = Number(quantity)
    if (nextQuantity < 1) {
      removeFromCart(id)
      return
    }
    updateItems((items) => items.map((item) => item.id === id
      ? { ...item, quantity: nextQuantity }
      : item))
  }

  function clearCart() {
    updateItems(() => [])
  }

  const cartCount = cartItems.reduce((sum, item) => sum + item.quantity, 0)
  const cartTotal = cartItems.reduce((sum, item) => sum + Number(item.price) * item.quantity, 0)
  const value = {
    cartItems,
    addToCart,
    removeFromCart,
    updateQuantity,
    clearCart,
    cartCount,
    cartTotal,
  }

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}
