import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import type { CartItem, ProductSize } from '../types/product'

interface CartStore {
  items: CartItem[]
  couponCode: string | null
  addItem: (productId: string, size: ProductSize, quantity?: number) => void
  removeItem: (productId: string, size: ProductSize) => void
  updateQuantity: (productId: string, size: ProductSize, quantity: number) => void
  updateSize: (productId: string, oldSize: ProductSize, newSize: ProductSize) => void
  applyCoupon: (code: string) => boolean
  removeCoupon: () => void
  clearCart: () => void
  getTotalCount: () => number
}

export const useCartStore = create<CartStore>()(
  persist(
    (set, get) => ({
      items: [],
      couponCode: null,

      addItem: (productId, size, quantity = 1) => {
        set((state) => {
          const existingIndex = state.items.findIndex(
            (i) => i.productId === productId && i.size === size
          )
          if (existingIndex >= 0) {
            const updated = [...state.items]
            updated[existingIndex] = {
              ...updated[existingIndex],
              quantity: Math.min(updated[existingIndex].quantity + quantity, 10),
            }
            return { items: updated }
          }
          return {
            items: [
              ...state.items,
              { productId, size, quantity: Math.min(quantity, 10), addedAt: Date.now() },
            ],
          }
        })
      },

      removeItem: (productId, size) => {
        set((state) => ({
          items: state.items.filter((i) => !(i.productId === productId && i.size === size)),
        }))
      },

      updateQuantity: (productId, size, quantity) => {
        if (quantity < 1) {
          get().removeItem(productId, size)
          return
        }
        set((state) => ({
          items: state.items.map((i) =>
            i.productId === productId && i.size === size
              ? { ...i, quantity: Math.min(quantity, 10) }
              : i
          ),
        }))
      },

      updateSize: (productId, oldSize, newSize) => {
        if (oldSize === newSize) return
        set((state) => {
          const source = state.items.find((i) => i.productId === productId && i.size === oldSize)
          if (!source) return state
          const target = state.items.find((i) => i.productId === productId && i.size === newSize)
          if (target) {
            return {
              items: state.items
                .filter((i) => !(i.productId === productId && i.size === oldSize))
                .map((i) =>
                  i.productId === productId && i.size === newSize
                    ? { ...i, quantity: Math.min(i.quantity + source.quantity, 10) }
                    : i
                ),
            }
          }
          return {
            items: state.items.map((i) =>
              i.productId === productId && i.size === oldSize ? { ...i, size: newSize } : i
            ),
          }
        })
      },

      applyCoupon: (code) => {
        const normalized = code.trim().toUpperCase()
        if (normalized === 'AXE10' || normalized === 'FIRST200') {
          set({ couponCode: normalized })
          return true
        }
        return false
      },

      removeCoupon: () => set({ couponCode: null }),

      clearCart: () => set({ items: [], couponCode: null }),

      getTotalCount: () => get().items.reduce((sum, item) => sum + item.quantity, 0),
    }),
    {
      name: 'axe-company-cart',
    }
  )
)
