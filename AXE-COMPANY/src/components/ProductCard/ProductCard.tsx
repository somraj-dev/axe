import { Heart, ShoppingBag, Star } from 'lucide-react'
import { useState } from 'react'
import toast from 'react-hot-toast'
import { Link } from 'react-router-dom'
import { useCartStore } from '../../store/cartStore'
import { useWishlistStore } from '../../store/wishlistStore'
import type { Product } from '../../types/product'
import { formatPrice, formatRatingCount } from '../../utils/format'

interface ProductCardProps {
  product: Product
}

export function ProductCard({ product }: ProductCardProps) {
  const [imgError, setImgError] = useState(false)
  const isWishlisted = useWishlistStore((s) => s.productIds.includes(product.id))
  const toggleWishlist = useWishlistStore((s) => s.toggleItem)
  const addItem = useCartStore((s) => s.addItem)

  function handleWishlist(e: React.MouseEvent) {
    e.preventDefault()
    e.stopPropagation()
    const added = toggleWishlist(product.id)
    toast.success(added ? 'Added to wishlist' : 'Removed from wishlist', {
      id: `wish-${product.id}`,
    })
  }

  function handleQuickAdd(e: React.MouseEvent) {
    e.preventDefault()
    e.stopPropagation()
    if (!product.inStock) {
      toast.error('Currently out of stock')
      return
    }
    const defaultSize = product.sizes.includes('M') ? 'M' : product.sizes[0]
    addItem(product.id, defaultSize, 1)
    toast.success(`Added (${defaultSize}) to bag`, { id: `bag-${product.id}` })
  }

  return (
    <Link
      to={`/product/${product.id}`}
      className="group relative flex flex-col bg-white border border-transparent hover:border-[#eaeaec] hover:shadow-[0_4px_18px_rgba(40,44,63,0.08)] transition-all duration-200 overflow-hidden"
    >
      {/* Image Container */}
      <div className="relative aspect-[3/4] w-full overflow-hidden bg-[#f5f5f6]">
        {!imgError ? (
          <img
            src={product.images[0]}
            alt={`${product.brand} ${product.name}`}
            loading="lazy"
            onError={() => setImgError(true)}
            className="h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
          />
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#f5f5f6] to-[#eaeaec] p-4 text-center">
            <span className="text-[11px] font-extrabold uppercase tracking-[0.14em] text-[#ff3f6c]">
              {product.brand}
            </span>
            <span className="mt-1 text-[12px] text-[#535766] line-clamp-2">{product.name}</span>
          </div>
        )}

        {/* Top-left badge */}
        {product.badge && (
          <span className="absolute left-2 top-2 rounded-sm bg-white/95 px-1.5 py-0.5 text-[10px] font-extrabold uppercase tracking-wider text-[#282c3f] shadow-sm">
            {product.badge}
          </span>
        )}

        {/* Out of stock overlay */}
        {!product.inStock && (
          <div className="absolute inset-0 bg-white/60 flex items-center justify-center">
            <span className="rounded bg-[#282c3f] px-2.5 py-1 text-[11px] font-bold uppercase tracking-wider text-white">
              Out of Stock
            </span>
          </div>
        )}

        {/* Wishlist Heart */}
        <button
          type="button"
          onClick={handleWishlist}
          aria-label={isWishlisted ? 'Remove from wishlist' : 'Add to wishlist'}
          className="absolute right-2.5 top-2.5 flex h-8 w-8 items-center justify-center rounded-full bg-white/90 text-[#535766] shadow-sm hover:scale-110 transition-transform"
        >
          <Heart
            className={`h-4 w-4 ${isWishlisted ? 'fill-[#ff3f6c] text-[#ff3f6c]' : 'text-[#535766]'}`}
          />
        </button>

        {/* Rating Pill (Myntra style bottom-left) */}
        <div className="absolute left-2.5 bottom-2.5 inline-flex items-center gap-1 rounded-sm bg-white/92 px-1.5 py-0.5 text-[11.5px] font-bold text-[#282c3f] shadow-sm backdrop-blur-xs">
          <span>{product.rating.toFixed(1)}</span>
          <Star className="h-3 w-3 fill-[#14958f] text-[#14958f]" />
          <span className="text-[#d4d5d9] font-normal">|</span>
          <span className="font-semibold text-[#535766]">
            {formatRatingCount(product.ratingCount)}
          </span>
        </div>

        {/* Quick Add Hover Overlay */}
        {product.inStock && (
          <div className="absolute inset-x-0 bottom-0 translate-y-full group-hover:translate-y-0 transition-transform duration-200 bg-white/96 border-t border-[#eaeaec] p-2.5">
            <button
              type="button"
              onClick={handleQuickAdd}
              className="flex w-full items-center justify-center gap-1.5 rounded-sm bg-[#ff3f6c] py-2 text-[11.5px] font-bold uppercase tracking-wider text-white hover:bg-[#e5325d] transition-colors"
            >
              <ShoppingBag className="h-3.5 w-3.5" />
              Quick Add ({product.sizes.includes('M') ? 'M' : product.sizes[0]})
            </button>
          </div>
        )}
      </div>

      {/* Product Info */}
      <div className="p-2.5 sm:p-3 flex flex-col gap-0.5 flex-1">
        <h3 className="text-[14px] font-bold text-[#282c3f] truncate">{product.brand}</h3>
        <p className="text-[13px] text-[#535766] truncate">{product.name}</p>
        <div className="mt-1.5 flex flex-wrap items-baseline gap-1.5">
          <span className="text-[14px] font-bold text-[#282c3f]">
            {formatPrice(product.price)}
          </span>
          {product.originalPrice > product.price && (
            <>
              <span className="text-[12px] text-[#7e818c] line-through">
                {formatPrice(product.originalPrice)}
              </span>
              <span className="text-[11.5px] font-semibold text-[#ff905a]">
                ({product.discount}% OFF)
              </span>
            </>
          )}
        </div>
      </div>
    </Link>
  )
}
