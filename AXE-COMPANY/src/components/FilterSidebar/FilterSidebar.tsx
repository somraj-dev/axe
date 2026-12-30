import { ChevronDown, ChevronUp, Search, Star, X } from 'lucide-react'
import { useMemo, useState } from 'react'
import {
  ALL_BRANDS,
  ALL_FABRICS,
  ALL_OCCASIONS,
  ALL_PRODUCT_TYPES,
  ALL_SLEEVE_LENGTHS,
} from '../../data/products'
import type { FilterState, Gender, ProductColor, ProductSize } from '../../types/product'
import { countActiveFilters } from '../../utils/filterProducts'
import { COLOR_HEX } from '../../utils/format'
import { PriceSlider } from '../PriceSlider/PriceSlider'

interface FilterSidebarProps {
  filters: FilterState
  onChange: (next: Partial<FilterState>) => void
  onClearAll: () => void
  mobileOpen?: boolean
  onCloseMobile?: () => void
}

const GENDERS: Gender[] = ['Men', 'Women', 'Boys', 'Girls']
const COLORS: ProductColor[] = [
  'White',
  'Black',
  'Blue',
  'Red',
  'Green',
  'Yellow',
  'Grey',
  'Multi-colour',
]
const SIZES: ProductSize[] = ['XS', 'S', 'M', 'L', 'XL', 'XXL']
const DISCOUNTS = [10, 20, 30, 50, 70]
const RATINGS = [4, 3.5, 3]

function toggleInArray<T>(arr: T[], value: T): T[] {
  return arr.includes(value) ? arr.filter((v) => v !== value) : [...arr, value]
}

interface SectionProps {
  title: string
  defaultOpen?: boolean
  children: React.ReactNode
}

function FilterSection({ title, defaultOpen = true, children }: SectionProps) {
  const [open, setOpen] = useState(defaultOpen)
  return (
    <div className="border-b border-[#eaeaec] py-4">
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        className="flex w-full items-center justify-between text-[12px] font-extrabold uppercase tracking-[0.05em] text-[#282c3f]"
      >
        <span>{title}</span>
        {open ? (
          <ChevronUp className="h-4 w-4 text-[#94969f]" />
        ) : (
          <ChevronDown className="h-4 w-4 text-[#94969f]" />
        )}
      </button>
      {open && <div className="mt-3">{children}</div>}
    </div>
  )
}

export function FilterSidebar({
  filters,
  onChange,
  onClearAll,
  mobileOpen = false,
  onCloseMobile,
}: FilterSidebarProps) {
  const [brandSearch, setBrandSearch] = useState('')
  const activeCount = countActiveFilters(filters)

  const filteredBrands = useMemo(() => {
    const q = brandSearch.trim().toLowerCase()
    if (!q) return ALL_BRANDS
    return ALL_BRANDS.filter((b) => b.toLowerCase().includes(q))
  }, [brandSearch])

  const content = (
    <div className="flex flex-col h-full">
      {/* Header */}
      <div className="flex items-center justify-between pb-3 border-b border-[#eaeaec]">
        <div className="flex items-center gap-2">
          <h2 className="text-[14px] font-extrabold uppercase tracking-wider text-[#282c3f]">
            Filters
          </h2>
          {activeCount > 0 && (
            <span className="inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-[#ff3f6c] px-1.5 text-[10.5px] font-bold text-white">
              {activeCount}
            </span>
          )}
        </div>
        <div className="flex items-center gap-3">
          {activeCount > 0 && (
            <button
              type="button"
              onClick={onClearAll}
              className="text-[11.5px] font-bold uppercase text-[#ff3f6c] hover:underline"
            >
              Clear All
            </button>
          )}
          {onCloseMobile && (
            <button
              type="button"
              onClick={onCloseMobile}
              className="lg:hidden p-1 text-[#535766]"
              aria-label="Close filters"
            >
              <X className="h-5 w-5" />
            </button>
          )}
        </div>
      </div>

      {/* Scrollable Sections */}
      <div className="flex-1 overflow-y-auto axe-scroll pr-2">
        {/* Gender */}
        <FilterSection title="Gender">
          <div className="space-y-2">
            {GENDERS.map((g) => (
              <label key={g} className="flex items-center gap-2.5 text-[13px] text-[#282c3f] cursor-pointer">
                <input
                  type="checkbox"
                  checked={filters.genders.includes(g)}
                  onChange={() => onChange({ genders: toggleInArray(filters.genders, g) })}
                  className="h-4 w-4 accent-[#ff3f6c] rounded cursor-pointer"
                />
                <span>{g}</span>
              </label>
            ))}
          </div>
        </FilterSection>

        {/* Brand */}
        <FilterSection title="Brand">
          <div className="relative mb-2.5">
            <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-[#94969f]" />
            <input
              type="text"
              value={brandSearch}
              onChange={(e) => setBrandSearch(e.target.value)}
              placeholder="Search brand"
              className="w-full rounded bg-[#f5f5f6] pl-8 pr-2.5 py-1.5 text-[12.5px] text-[#282c3f] placeholder:text-[#94969f] focus:bg-white focus:outline-none focus:ring-1 focus:ring-[#ff3f6c]"
            />
          </div>
          <div className="max-h-44 overflow-y-auto axe-scroll space-y-2">
            {filteredBrands.map((brand) => (
              <label key={brand} className="flex items-center gap-2.5 text-[13px] text-[#282c3f] cursor-pointer">
                <input
                  type="checkbox"
                  checked={filters.brands.includes(brand)}
                  onChange={() => onChange({ brands: toggleInArray(filters.brands, brand) })}
                  className="h-4 w-4 accent-[#ff3f6c] rounded cursor-pointer"
                />
                <span className="truncate">{brand}</span>
              </label>
            ))}
            {filteredBrands.length === 0 && (
              <p className="text-[12px] text-[#94969f]">No brands match &ldquo;{brandSearch}&rdquo;</p>
            )}
          </div>
        </FilterSection>

        {/* Price */}
        <FilterSection title="Price">
          <PriceSlider
            minPrice={filters.minPrice}
            maxPrice={filters.maxPrice}
            onChange={(minPrice, maxPrice) => onChange({ minPrice, maxPrice })}
          />
        </FilterSection>

        {/* Color */}
        <FilterSection title="Color">
          <div className="space-y-2">
            {COLORS.map((color) => (
              <label key={color} className="flex items-center gap-2.5 text-[13px] text-[#282c3f] cursor-pointer">
                <input
                  type="checkbox"
                  checked={filters.colors.includes(color)}
                  onChange={() => onChange({ colors: toggleInArray(filters.colors, color) })}
                  className="h-4 w-4 accent-[#ff3f6c] rounded cursor-pointer"
                />
                <span
                  className="h-3.5 w-3.5 rounded-full border border-[#d4d5d9] shrink-0"
                  style={{ background: COLOR_HEX[color] }}
                />
                <span>{color}</span>
              </label>
            ))}
          </div>
        </FilterSection>

        {/* Discount */}
        <FilterSection title="Discount Range">
          <div className="space-y-2">
            {DISCOUNTS.map((d) => (
              <label key={d} className="flex items-center gap-2.5 text-[13px] text-[#282c3f] cursor-pointer">
                <input
                  type="radio"
                  name="discount-range"
                  checked={filters.minDiscount === d}
                  onChange={() =>
                    onChange({ minDiscount: filters.minDiscount === d ? 0 : d })
                  }
                  onClick={() => {
                    if (filters.minDiscount === d) onChange({ minDiscount: 0 })
                  }}
                  className="h-4 w-4 accent-[#ff3f6c] cursor-pointer"
                />
                <span>{d}% and above</span>
              </label>
            ))}
          </div>
        </FilterSection>

        {/* Size */}
        <FilterSection title="Size">
          <div className="flex flex-wrap gap-2">
            {SIZES.map((size) => {
              const selected = filters.sizes.includes(size)
              return (
                <button
                  key={size}
                  type="button"
                  onClick={() => onChange({ sizes: toggleInArray(filters.sizes, size) })}
                  className={`min-w-[42px] rounded-sm border px-2.5 py-1.5 text-[12px] font-bold transition-colors ${
                    selected
                      ? 'border-[#ff3f6c] bg-[#fff0f4] text-[#ff3f6c]'
                      : 'border-[#d4d5d9] text-[#282c3f] hover:border-[#282c3f]'
                  }`}
                >
                  {size}
                </button>
              )
            })}
          </div>
        </FilterSection>

        {/* Customer Rating */}
        <FilterSection title="Customer Rating" defaultOpen={false}>
          <div className="space-y-2">
            {RATINGS.map((r) => (
              <label key={r} className="flex items-center gap-2 text-[13px] text-[#282c3f] cursor-pointer">
                <input
                  type="radio"
                  name="min-rating"
                  checked={filters.minRating === r}
                  onChange={() => onChange({ minRating: r })}
                  onClick={() => {
                    if (filters.minRating === r) onChange({ minRating: 0 })
                  }}
                  className="h-4 w-4 accent-[#ff3f6c] cursor-pointer"
                />
                <span className="inline-flex items-center gap-1">
                  {r} <Star className="h-3.5 w-3.5 fill-[#14958f] text-[#14958f]" /> &amp; above
                </span>
              </label>
            ))}
          </div>
        </FilterSection>

        {/* Availability */}
        <FilterSection title="Availability" defaultOpen={false}>
          <label className="flex items-center gap-2.5 text-[13px] text-[#282c3f] cursor-pointer">
            <input
              type="checkbox"
              checked={filters.inStockOnly}
              onChange={(e) => onChange({ inStockOnly: e.target.checked })}
              className="h-4 w-4 accent-[#ff3f6c] rounded cursor-pointer"
            />
            <span>Exclude out of stock</span>
          </label>
        </FilterSection>

        {/* Product Type */}
        <FilterSection title="Product Type" defaultOpen={false}>
          <div className="max-h-40 overflow-y-auto axe-scroll space-y-2">
            {ALL_PRODUCT_TYPES.map((type) => (
              <label key={type} className="flex items-center gap-2.5 text-[13px] text-[#282c3f] cursor-pointer">
                <input
                  type="checkbox"
                  checked={filters.productTypes.includes(type)}
                  onChange={() =>
                    onChange({ productTypes: toggleInArray(filters.productTypes, type) })
                  }
                  className="h-4 w-4 accent-[#ff3f6c] rounded cursor-pointer"
                />
                <span>{type}</span>
              </label>
            ))}
          </div>
        </FilterSection>

        {/* Fabric */}
        <FilterSection title="Fabric" defaultOpen={false}>
          <div className="max-h-40 overflow-y-auto axe-scroll space-y-2">
            {ALL_FABRICS.map((fabric) => (
              <label key={fabric} className="flex items-center gap-2.5 text-[13px] text-[#282c3f] cursor-pointer">
                <input
                  type="checkbox"
                  checked={filters.fabrics.includes(fabric)}
                  onChange={() => onChange({ fabrics: toggleInArray(filters.fabrics, fabric) })}
                  className="h-4 w-4 accent-[#ff3f6c] rounded cursor-pointer"
                />
                <span>{fabric}</span>
              </label>
            ))}
          </div>
        </FilterSection>

        {/* Occasion */}
        <FilterSection title="Occasion" defaultOpen={false}>
          <div className="space-y-2">
            {ALL_OCCASIONS.map((occ) => (
              <label key={occ} className="flex items-center gap-2.5 text-[13px] text-[#282c3f] cursor-pointer">
                <input
                  type="checkbox"
                  checked={filters.occasions.includes(occ)}
                  onChange={() => onChange({ occasions: toggleInArray(filters.occasions, occ) })}
                  className="h-4 w-4 accent-[#ff3f6c] rounded cursor-pointer"
                />
                <span>{occ}</span>
              </label>
            ))}
          </div>
        </FilterSection>

        {/* Sleeve Length */}
        <FilterSection title="Sleeve Length" defaultOpen={false}>
          <div className="space-y-2">
            {ALL_SLEEVE_LENGTHS.map((sl) => (
              <label key={sl} className="flex items-center gap-2.5 text-[13px] text-[#282c3f] cursor-pointer">
                <input
                  type="checkbox"
                  checked={filters.sleeveLengths.includes(sl)}
                  onChange={() =>
                    onChange({ sleeveLengths: toggleInArray(filters.sleeveLengths, sl) })
                  }
                  className="h-4 w-4 accent-[#ff3f6c] rounded cursor-pointer"
                />
                <span>{sl}</span>
              </label>
            ))}
          </div>
        </FilterSection>
      </div>

      {/* Mobile Apply Footer */}
      {onCloseMobile && (
        <div className="lg:hidden pt-3 border-t border-[#eaeaec] flex gap-2.5">
          <button
            type="button"
            onClick={onClearAll}
            className="flex-1 rounded border border-[#d4d5d9] py-2.5 text-[13px] font-bold text-[#282c3f]"
          >
            Reset
          </button>
          <button
            type="button"
            onClick={onCloseMobile}
            className="flex-1 rounded bg-[#ff3f6c] py-2.5 text-[13px] font-bold text-white"
          >
            Apply Filters
          </button>
        </div>
      )}
    </div>
  )

  return (
    <>
      {/* Desktop sticky sidebar */}
      <aside className="hidden lg:block w-[250px] shrink-0 border-r border-[#eaeaec] pr-5">
        <div className="sticky top-[96px] max-h-[calc(100vh-116px)] flex flex-col">
          {content}
        </div>
      </aside>

      {/* Mobile slide-out drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div
            className="fixed inset-0 bg-black/45"
            onClick={onCloseMobile}
            aria-hidden="true"
          />
          <aside className="relative z-10 w-[86%] max-w-[340px] h-full bg-white p-5 shadow-2xl">
            {content}
          </aside>
        </div>
      )}
    </>
  )
}
