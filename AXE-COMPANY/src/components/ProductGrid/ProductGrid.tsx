import { PackageSearch } from 'lucide-react'
import type { Product } from '../../types/product'
import { ProductCard } from '../ProductCard/ProductCard'

interface ProductGridProps {
  products: Product[]
  loading?: boolean
  onClearFilters?: () => void
  compact?: boolean
}

export function ProductGrid({
  products,
  loading = false,
  onClearFilters,
  compact = false,
}: ProductGridProps) {
  const gridCols = compact
    ? 'grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5'
    : 'grid-cols-1 min-[400px]:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5'

  if (loading) {
    return (
      <div className={`grid ${gridCols} gap-3 sm:gap-4 lg:gap-5`}>
        {Array.from({ length: 10 }).map((_, i) => (
          <div key={i} className="animate-pulse">
            <div className="aspect-[3/4] w-full bg-[#f0f0f2] rounded-sm" />
            <div className="mt-2.5 h-3.5 w-2/3 bg-[#f0f0f2] rounded" />
            <div className="mt-1.5 h-3 w-full bg-[#f5f5f6] rounded" />
            <div className="mt-2 h-3.5 w-1/2 bg-[#f0f0f2] rounded" />
          </div>
        ))}
      </div>
    )
  }

  if (products.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-20 px-4 text-center border border-dashed border-[#d4d5d9] rounded-lg bg-[#fafbfc]">
        <PackageSearch className="h-12 w-12 text-[#94969f] mb-3 stroke-[1.5]" />
        <h3 className="text-[18px] font-bold text-[#282c3f]">No matching products found</h3>
        <p className="text-[13.5px] text-[#696e79] mt-1 max-w-md">
          We couldn&rsquo;t find any items matching your active filters or search query. Try
          widening your selection.
        </p>
        {onClearFilters && (
          <button
            type="button"
            onClick={onClearFilters}
            className="mt-5 rounded bg-[#ff3f6c] px-6 py-2.5 text-[13px] font-bold uppercase tracking-wide text-white hover:bg-[#e5325d] transition-colors"
          >
            Clear All Filters
          </button>
        )}
      </div>
    )
  }

  return (
    <div className={`grid ${gridCols} gap-3 sm:gap-4 lg:gap-5`}>
      {products.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  )
}
