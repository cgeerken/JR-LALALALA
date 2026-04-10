import { useEffect, useMemo, useState } from 'react'
import { CartContext } from './cartContext.js'

const STORAGE_KEY = 'jr-lalalala-cart'

function readCart() {
  if (typeof window === 'undefined') {
    return []
  }

  try {
    const saved = window.localStorage.getItem(STORAGE_KEY)
    return saved ? JSON.parse(saved) : []
  } catch {
    return []
  }
}

function createLineId(productId, size, color) {
  return `${productId}-${size}-${color}`
}

function CartProvider({ children }) {
  const [items, setItems] = useState(readCart)

  useEffect(() => {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(items))
  }, [items])

  const value = useMemo(() => {
    const addItem = ({ product, size, color, quantity = 1 }) => {
      const lineId = createLineId(product.id, size, color)

      setItems((current) => {
        const existing = current.find((item) => item.lineId === lineId)

        if (existing) {
          return current.map((item) =>
            item.lineId === lineId
              ? { ...item, quantity: item.quantity + quantity }
              : item,
          )
        }

        return [
          ...current,
          {
            lineId,
            productId: product.id,
            slug: product.slug,
            name: product.name,
            price: product.price,
            image: product.image,
            size,
            color,
            quantity,
          },
        ]
      })
    }

    const updateQuantity = (lineId, quantity) => {
      setItems((current) =>
        current.map((item) =>
          item.lineId === lineId
            ? { ...item, quantity: Math.max(1, quantity) }
            : item,
        ),
      )
    }

    const removeItem = (lineId) => {
      setItems((current) => current.filter((item) => item.lineId !== lineId))
    }

    const clearCart = () => setItems([])

    const itemCount = items.reduce((total, item) => total + item.quantity, 0)
    const subtotal = items.reduce(
      (total, item) => total + item.price * item.quantity,
      0,
    )

    return {
      items,
      itemCount,
      subtotal,
      addItem,
      updateQuantity,
      removeItem,
      clearCart,
    }
  }, [items])

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}

export default CartProvider
