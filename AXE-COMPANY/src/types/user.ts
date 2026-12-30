export interface UserProfile {
  id: string
  fullName: string
  email: string
  phone: string
  gender?: 'Men' | 'Women' | 'Prefer not to say'
  joinedAt: string
  isDemo: true
}

export interface Address {
  id: string
  fullName: string
  phone: string
  pincode: string
  street: string
  city: string
  state: string
  type: 'Home' | 'Work'
  isDefault: boolean
}

export interface OrderItem {
  productId: string
  brand: string
  name: string
  image: string
  size: string
  quantity: number
  price: number
}

export interface Order {
  id: string
  placedAt: string
  status: 'Confirmed' | 'Packed' | 'Shipped' | 'Delivered'
  totalAmount: number
  discountAmount: number
  items: OrderItem[]
  shippingAddress: string
}
