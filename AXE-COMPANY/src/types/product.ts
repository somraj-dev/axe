export type Gender = 'Men' | 'Women' | 'Boys' | 'Girls' | 'Unisex'

export type NavSection = 'men' | 'women' | 'kids' | 'home' | 'beauty' | 'genz' | 'studio'

export type ProductColor =
  | 'White'
  | 'Black'
  | 'Blue'
  | 'Red'
  | 'Green'
  | 'Yellow'
  | 'Grey'
  | 'Multi-colour'

export type ProductSize = 'XS' | 'S' | 'M' | 'L' | 'XL' | 'XXL' | 'One Size' | 'UK 7' | 'UK 8' | 'UK 9' | 'UK 10'

export interface ProductSpecification {
  label: string
  value: string
}

export interface Product {
  id: string
  brand: string
  name: string
  category: string
  subcategory: string
  navSection: NavSection
  gender: Gender
  price: number
  originalPrice: number
  discount: number
  rating: number
  ratingCount: number
  sizes: ProductSize[]
  colors: ProductColor[]
  primaryColor: ProductColor
  productType: string
  fabric: string
  occasion: string
  sleeveLength: string
  inStock: boolean
  images: string[]
  description: string
  specifications: ProductSpecification[]
  badge?: string
}

export type SortOption =
  | 'recommended'
  | 'newest'
  | 'popularity'
  | 'discount'
  | 'price_asc'
  | 'price_desc'
  | 'rating'

export interface FilterState {
  brands: string[]
  colors: ProductColor[]
  sizes: ProductSize[]
  genders: Gender[]
  minPrice: number
  maxPrice: number
  minDiscount: number
  minRating: number
  inStockOnly: boolean
  productTypes: string[]
  fabrics: string[]
  occasions: string[]
  sleeveLengths: string[]
  searchQuery: string
  category: string
  navSection: string
  sortBy: SortOption
}

export interface MenuColumn {
  heading: string
  links: { label: string; to: string }[]
}

export interface NavCategory {
  id: NavSection
  label: string
  to: string
  accent?: boolean
  badge?: string
  columns: MenuColumn[]
}

export interface CartItem {
  productId: string
  size: ProductSize
  quantity: number
  addedAt: number
}
