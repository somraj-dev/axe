import type { FilterState, Product } from '../types/product'

export const DEFAULT_MIN_PRICE = 0
export const DEFAULT_MAX_PRICE = 8000

export function createInitialFilters(overrides: Partial<FilterState> = {}): FilterState {
  return {
    brands: [],
    colors: [],
    sizes: [],
    genders: [],
    minPrice: DEFAULT_MIN_PRICE,
    maxPrice: DEFAULT_MAX_PRICE,
    minDiscount: 0,
    minRating: 0,
    inStockOnly: false,
    productTypes: [],
    fabrics: [],
    occasions: [],
    sleeveLengths: [],
    searchQuery: '',
    category: '',
    navSection: '',
    sortBy: 'recommended',
    ...overrides,
  }
}

export function countActiveFilters(filters: FilterState): number {
  let count = 0
  count += filters.brands.length
  count += filters.colors.length
  count += filters.sizes.length
  count += filters.genders.length
  count += filters.productTypes.length
  count += filters.fabrics.length
  count += filters.occasions.length
  count += filters.sleeveLengths.length
  if (filters.minPrice > DEFAULT_MIN_PRICE || filters.maxPrice < DEFAULT_MAX_PRICE) count += 1
  if (filters.minDiscount > 0) count += 1
  if (filters.minRating > 0) count += 1
  if (filters.inStockOnly) count += 1
  return count
}

export function filterAndSortProducts(products: Product[], filters: FilterState): Product[] {
  const query = filters.searchQuery.trim().toLowerCase()

  const filtered = products.filter((p) => {
    if (filters.navSection && filters.navSection !== 'all') {
      if (filters.navSection === 'genz') {
        if (p.navSection !== 'genz' && p.occasion !== 'Streetwear' && p.occasion !== 'Casual') {
          return false
        }
      } else if (filters.navSection === 'studio') {
        if (p.navSection !== 'studio' && !p.badge && p.rating < 4.4) {
          return false
        }
      } else if (p.navSection !== filters.navSection) {
        return false
      }
    }

    if (filters.category) {
      const cat = filters.category.toLowerCase()
      const matchesCat =
        p.category.toLowerCase() === cat ||
        p.subcategory.toLowerCase() === cat ||
        p.productType.toLowerCase().includes(cat)
      if (!matchesCat) return false
    }

    if (query) {
      const haystack = [
        p.brand,
        p.name,
        p.category,
        p.subcategory,
        p.productType,
        p.gender,
        p.fabric,
        p.occasion,
        ...p.colors,
      ]
        .join(' ')
        .toLowerCase()
      if (!haystack.includes(query)) return false
    }

    if (filters.genders.length > 0 && !filters.genders.includes(p.gender)) {
      return false
    }

    if (filters.brands.length > 0 && !filters.brands.includes(p.brand)) {
      return false
    }

    if (
      filters.colors.length > 0 &&
      !p.colors.some((c) => filters.colors.includes(c))
    ) {
      return false
    }

    if (
      filters.sizes.length > 0 &&
      !p.sizes.some((s) => filters.sizes.includes(s))
    ) {
      return false
    }

    if (p.price < filters.minPrice || p.price > filters.maxPrice) {
      return false
    }

    if (filters.minDiscount > 0 && p.discount < filters.minDiscount) {
      return false
    }

    if (filters.minRating > 0 && p.rating < filters.minRating) {
      return false
    }

    if (filters.inStockOnly && !p.inStock) {
      return false
    }

    if (filters.productTypes.length > 0 && !filters.productTypes.includes(p.productType)) {
      return false
    }

    if (filters.fabrics.length > 0 && !filters.fabrics.includes(p.fabric)) {
      return false
    }

    if (filters.occasions.length > 0 && !filters.occasions.includes(p.occasion)) {
      return false
    }

    if (filters.sleeveLengths.length > 0 && !filters.sleeveLengths.includes(p.sleeveLength)) {
      return false
    }

    return true
  })

  const sorted = [...filtered]
  switch (filters.sortBy) {
    case 'price_asc':
      sorted.sort((a, b) => a.price - b.price)
      break
    case 'price_desc':
      sorted.sort((a, b) => b.price - a.price)
      break
    case 'discount':
      sorted.sort((a, b) => b.discount - a.discount)
      break
    case 'popularity':
      sorted.sort((a, b) => b.ratingCount - a.ratingCount)
      break
    case 'rating':
      sorted.sort((a, b) => b.rating - a.rating || b.ratingCount - a.ratingCount)
      break
    case 'newest':
      sorted.sort((a, b) => b.id.localeCompare(a.id))
      break
    case 'recommended':
    default:
      sorted.sort((a, b) => b.rating * Math.log10(b.ratingCount + 10) - a.rating * Math.log10(a.ratingCount + 10))
      break
  }

  return sorted
}
