import { SlidersHorizontal, X } from 'lucide-react'
import { useMemo, useState } from 'react'
import { useParams, useSearchParams } from 'react-router-dom'
import { Breadcrumb } from '../../components/Breadcrumb/Breadcrumb'
import { FilterSidebar } from '../../components/FilterSidebar/FilterSidebar'
import { ProductGrid } from '../../components/ProductGrid/ProductGrid'
import { PRODUCTS } from '../../data/products'
import type { FilterState, Gender, SortOption } from '../../types/product'
import {
  countActiveFilters,
  createInitialFilters,
  DEFAULT_MAX_PRICE,
  DEFAULT_MIN_PRICE,
  filterAndSortProducts,
} from '../../utils/filterProducts'

const SECTION_TITLES: Record<string, string> = {
  all: 'All Products',
  men: 'Men',
  women: 'Women',
  kids: 'Kids',
  home: 'Home & Living',
  beauty: 'Beauty',
  genz: 'GenZ Streetwear',
  studio: 'AXE Studio',
}

const SORT_LABELS: { value: SortOption; label: string }[] = [
  { value: 'recommended', label: 'Recommended' },
  { value: 'newest', label: "What's New" },
  { value: 'popularity', label: 'Popularity' },
  { value: 'discount', label: 'Better Discount' },
  { value: 'price_asc', label: 'Price: Low to High' },
  { value: 'price_desc', label: 'Price: High to Low' },
  { value: 'rating', label: 'Customer Rating' },
]

export function CategoryPage() {
  const { section = 'all' } = useParams<{ section: string }>()
  const [searchParams] = useSearchParams()
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false)

  const urlCategory = searchParams.get('category') || ''
  const urlQuery = searchParams.get('q') || ''
  const urlGender = searchParams.get('gender') as Gender | null
  const urlSort = (searchParams.get('sort') as SortOption | null) || 'recommended'

  const routeKey = `${section}|${urlCategory}|${urlQuery}|${urlGender ?? ''}|${urlSort}`
  const [facetFilters, setFacetFilters] = useState<{ key: string; state: FilterState }>(() => ({
    key: routeKey,
    state: createInitialFilters({
      navSection: section,
      category: urlCategory,
      searchQuery: urlQuery,
      genders: urlGender ? [urlGender] : [],
      sortBy: urlSort,
    }),
  }))

  const filters =
    facetFilters.key === routeKey
      ? facetFilters.state
      : createInitialFilters({
          navSection: section,
          category: urlCategory,
          searchQuery: urlQuery,
          genders: urlGender ? [urlGender] : [],
          sortBy: urlSort,
        })

  const filteredProducts = useMemo(() => filterAndSortProducts(PRODUCTS, filters), [filters])
  const activeCount = countActiveFilters(filters)

  function updateFilters(partial: Partial<FilterState>) {
    setFacetFilters({ key: routeKey, state: { ...filters, ...partial } })
  }

  function clearAllFilters() {
    setFacetFilters({
      key: routeKey,
      state: createInitialFilters({
        navSection: section,
        category: urlCategory,
        searchQuery: urlQuery,
        sortBy: filters.sortBy,
      }),
    })
  }

  const sectionLabel = SECTION_TITLES[section] || 'Catalogue'
  const pageTitle = urlQuery
    ? `Search results for "${urlQuery}"`
    : urlCategory
      ? `${sectionLabel} ${urlCategory}`
      : sectionLabel

  const breadcrumbItems = [
    { label: 'Home', to: '/' },
    ...(section !== 'all' ? [{ label: sectionLabel, to: `/category/${section}` }] : []),
    ...(urlCategory ? [{ label: 'Clothing', to: `/category/${section}` }, { label: urlCategory }] : []),
    ...(urlQuery ? [{ label: `Search: ${urlQuery}` }] : []),
  ]
  if (breadcrumbItems.length === 1) {
    breadcrumbItems.push({ label: 'All Products' })
  }

  return (
    <div className="mx-auto max-w-[1440px] px-4 lg:px-8 py-5">
      {/* Breadcrumb & Title */}
      <div className="mb-5">
        <Breadcrumb items={breadcrumbItems} />
        <div className="mt-2.5 flex flex-wrap items-baseline gap-2">
          <h1 className="text-[18px] sm:text-[20px] font-extrabold text-[#282c3f]">
            {pageTitle}
          </h1>
          <span className="text-[14px] text-[#878b94]">
            - {filteredProducts.length} {filteredProducts.length === 1 ? 'item' : 'items'}
          </span>
        </div>
      </div>

      {/* Horizontal Filter Bar & Sort */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#eaeaec] pb-3.5 mb-5">
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setMobileFiltersOpen(true)}
            className="lg:hidden inline-flex items-center gap-2 rounded-sm border border-[#d4d5d9] px-3 py-1.5 text-[12.5px] font-bold text-[#282c3f]"
          >
            <SlidersHorizontal className="h-4 w-4 text-[#ff3f6c]" />
            Filters {activeCount > 0 && `(${activeCount})`}
          </button>

          {/* Active filter pills */}
          {filters.brands.map((b) => (
            <button
              key={`b-${b}`}
              type="button"
              onClick={() => updateFilters({ brands: filters.brands.filter((x) => x !== b) })}
              className="inline-flex items-center gap-1 rounded-full border border-[#d4d5d9] bg-white px-2.5 py-1 text-[12px] text-[#282c3f] hover:border-[#ff3f6c]"
            >
              {b} <X className="h-3 w-3 text-[#94969f]" />
            </button>
          ))}
          {filters.colors.map((c) => (
            <button
              key={`c-${c}`}
              type="button"
              onClick={() => updateFilters({ colors: filters.colors.filter((x) => x !== c) })}
              className="inline-flex items-center gap-1 rounded-full border border-[#d4d5d9] bg-white px-2.5 py-1 text-[12px] text-[#282c3f] hover:border-[#ff3f6c]"
            >
              {c} <X className="h-3 w-3 text-[#94969f]" />
            </button>
          ))}
          {filters.sizes.map((s) => (
            <button
              key={`s-${s}`}
              type="button"
              onClick={() => updateFilters({ sizes: filters.sizes.filter((x) => x !== s) })}
              className="inline-flex items-center gap-1 rounded-full border border-[#d4d5d9] bg-white px-2.5 py-1 text-[12px] text-[#282c3f] hover:border-[#ff3f6c]"
            >
              Size: {s} <X className="h-3 w-3 text-[#94969f]" />
            </button>
          ))}
          {filters.genders.map((g) => (
            <button
              key={`g-${g}`}
              type="button"
              onClick={() => updateFilters({ genders: filters.genders.filter((x) => x !== g) })}
              className="inline-flex items-center gap-1 rounded-full border border-[#d4d5d9] bg-white px-2.5 py-1 text-[12px] text-[#282c3f] hover:border-[#ff3f6c]"
            >
              {g} <X className="h-3 w-3 text-[#94969f]" />
            </button>
          ))}
          {filters.minDiscount > 0 && (
            <button
              type="button"
              onClick={() => updateFilters({ minDiscount: 0 })}
              className="inline-flex items-center gap-1 rounded-full border border-[#d4d5d9] bg-white px-2.5 py-1 text-[12px] text-[#282c3f] hover:border-[#ff3f6c]"
            >
              {filters.minDiscount}%+ Off <X className="h-3 w-3 text-[#94969f]" />
            </button>
          )}
          {(filters.minPrice > DEFAULT_MIN_PRICE || filters.maxPrice < DEFAULT_MAX_PRICE) && (
            <button
              type="button"
              onClick={() =>
                updateFilters({ minPrice: DEFAULT_MIN_PRICE, maxPrice: DEFAULT_MAX_PRICE })
              }
              className="inline-flex items-center gap-1 rounded-full border border-[#d4d5d9] bg-white px-2.5 py-1 text-[12px] text-[#282c3f] hover:border-[#ff3f6c]"
            >
              ₹{filters.minPrice}–₹{filters.maxPrice} <X className="h-3 w-3 text-[#94969f]" />
            </button>
          )}
        </div>

        {/* Sort Dropdown */}
        <label className="flex items-center gap-2 rounded-sm border border-[#d4d5d9] bg-white px-3 py-1.5 text-[13px] shrink-0">
          <span className="text-[#535766]">Sort by :</span>
          <select
            value={filters.sortBy}
            onChange={(e) => updateFilters({ sortBy: e.target.value as SortOption })}
            aria-label="Sort products"
            className="bg-transparent font-bold text-[#282c3f] focus:outline-none cursor-pointer"
          >
            {SORT_LABELS.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>
        </label>
      </div>

      {/* Sidebar + Product Grid */}
      <div className="flex gap-6">
        <FilterSidebar
          filters={filters}
          onChange={updateFilters}
          onClearAll={clearAllFilters}
          mobileOpen={mobileFiltersOpen}
          onCloseMobile={() => setMobileFiltersOpen(false)}
        />

        <div className="flex-1 min-w-0">
          <ProductGrid products={filteredProducts} onClearFilters={clearAllFilters} />
        </div>
      </div>
    </div>
  )
}
