import { create } from 'zustand'
import { persist } from 'zustand/middleware'

interface WishlistStore {
  productIds: string[]
  toggleItem: (productId: string) => boolean
  removeItem: (productId: string) => void
  hasItem: (productId: string) => boolean
  clearWishlist: () => void
}

export const useWishlistStore = create<WishlistStore>()(
  persist(
    (set, get) => ({
      productIds: [],

      toggleItem: (productId) => {
        const exists = get().productIds.includes(productId)
        set((state) => ({
          productIds: exists
            ? state.productIds.filter((id) => id !== productId)
            : [productId, ...state.productIds],
        }))
        return !exists
      },

      removeItem: (productId) => {
        set((state) => ({
          productIds: state.productIds.filter((id) => id !== productId),
        }))
      },

      hasItem: (productId) => get().productIds.includes(productId),

      clearWishlist: () => set({ productIds: [] }),
    }),
    {
      name: 'axe-company-wishlist',
    }
  )
)
