import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import type { Address, Order, UserProfile } from '../types/user'

interface AuthStore {
  user: UserProfile | null
  addresses: Address[]
  orders: Order[]
  demoLogin: (email: string, fullName?: string) => void
  demoRegister: (data: { fullName: string; email: string; phone: string }) => void
  updateProfile: (updates: Partial<Pick<UserProfile, 'fullName' | 'phone' | 'gender'>>) => void
  logout: () => void
  addAddress: (address: Omit<Address, 'id'>) => void
  removeAddress: (id: string) => void
  setDefaultAddress: (id: string) => void
  placeOrder: (order: Omit<Order, 'id' | 'placedAt' | 'status'>) => Order
}

const DEFAULT_DEMO_ORDERS: Order[] = [
  {
    id: 'AXE-2026-8412',
    placedAt: '2026-12-18',
    status: 'Delivered',
    totalAmount: 1848,
    discountAmount: 1450,
    shippingAddress: '42 MG Road, Indiranagar, Bengaluru, Karnataka - 560038',
    items: [
      {
        productId: 'axe-m-001',
        brand: 'AXE Atelier',
        name: 'Oversized Heavyweight Cotton Crew T-Shirt',
        image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=600&q=80',
        size: 'L',
        quantity: 1,
        price: 799,
      },
      {
        productId: 'axe-m-003',
        brand: 'Roadster',
        name: 'Solid Slim Fit Round Neck T-Shirt',
        image: 'https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?auto=format&fit=crop&w=600&q=80',
        size: 'M',
        quantity: 1,
        price: 1049,
      },
    ],
  },
]

const DEFAULT_DEMO_ADDRESSES: Address[] = [
  {
    id: 'addr-1',
    fullName: 'Aarav Sharma',
    phone: '9876543210',
    pincode: '560038',
    street: '42 MG Road, Indiranagar',
    city: 'Bengaluru',
    state: 'Karnataka',
    type: 'Home',
    isDefault: true,
  },
]

/**
 * Simulated client-side authentication store for demo purposes.
 * NOTE: Passwords are NEVER accepted for storage or persisted in browser storage.
 * Replace this store with real HTTP/JWT API calls when connecting a backend.
 */
export const useAuthStore = create<AuthStore>()(
  persist(
    (set) => ({
      user: null,
      addresses: DEFAULT_DEMO_ADDRESSES,
      orders: DEFAULT_DEMO_ORDERS,

      demoLogin: (email, fullName) => {
        const derivedName =
          fullName?.trim() ||
          email
            .split('@')[0]
            .replace(/[._-]/g, ' ')
            .replace(/\b\w/g, (c) => c.toUpperCase())
        set({
          user: {
            id: `demo-${Date.now()}`,
            fullName: derivedName || 'AXE Member',
            email: email.trim().toLowerCase(),
            phone: '9876543210',
            gender: 'Prefer not to say',
            joinedAt: new Date().toISOString().slice(0, 10),
            isDemo: true,
          },
        })
      },

      demoRegister: ({ fullName, email, phone }) => {
        set({
          user: {
            id: `demo-${Date.now()}`,
            fullName: fullName.trim(),
            email: email.trim().toLowerCase(),
            phone: phone.trim(),
            gender: 'Prefer not to say',
            joinedAt: new Date().toISOString().slice(0, 10),
            isDemo: true,
          },
        })
      },

      updateProfile: (updates) => {
        set((state) => (state.user ? { user: { ...state.user, ...updates } } : state))
      },

      logout: () => set({ user: null }),

      addAddress: (address) => {
        set((state) => {
          const newAddr: Address = { ...address, id: `addr-${Date.now()}` }
          const existing = address.isDefault
            ? state.addresses.map((a) => ({ ...a, isDefault: false }))
            : state.addresses
          return { addresses: [newAddr, ...existing] }
        })
      },

      removeAddress: (id) => {
        set((state) => {
          const remaining = state.addresses.filter((a) => a.id !== id)
          if (remaining.length > 0 && !remaining.some((a) => a.isDefault)) {
            remaining[0] = { ...remaining[0], isDefault: true }
          }
          return { addresses: remaining }
        })
      },

      setDefaultAddress: (id) => {
        set((state) => ({
          addresses: state.addresses.map((a) => ({ ...a, isDefault: a.id === id })),
        }))
      },

      placeOrder: (orderData) => {
        const created: Order = {
          ...orderData,
          id: `AXE-2026-${Math.floor(1000 + Math.random() * 9000)}`,
          placedAt: new Date().toISOString().slice(0, 10),
          status: 'Confirmed',
        }
        set((state) => ({ orders: [created, ...state.orders] }))
        return created
      },
    }),
    {
      name: 'axe-company-auth',
    }
  )
)
