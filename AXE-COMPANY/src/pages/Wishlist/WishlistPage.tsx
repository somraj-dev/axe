import { Heart, ShoppingBag, X } from 'lucide-react'
import toast from 'react-hot-toast'
import { Link } from 'react-router-dom'
import { getProductById } from '../../data/products'
import { useCartStore } from '../../store/cartStore'
import { useWishlistStore } from '../../store/wishlistStore'
import { formatPrice } from '../../utils/format'

export function WishlistPage() {
  const productIds = useWishlistStore((s) => s.productIds)
  const removeItem = useWishlistStore((s) => s.removeItem)
  const addItem = useCartStore((s) => s.addItem)

  const products = productIds
    .map((id) => getProductById(id))
    .filter((p): p is NonNullable<typeof p> => Boolean(p))

  function handleMoveToBag(productId: string) {
    const product = getProductById(productId)
    if (!product) return
    if (!product.inStock) {
      toast.error('This item is currently out of stock')
      return
    }
    const defaultSize = product.sizes.includes('M') ? 'M' : product.sizes[0]
    addItem(product.id, defaultSize, 1)
    removeItem(product.id)
    toast.success(`Moved (${defaultSize}) to shopping bag`)
  }

  if (products.length === 0) {
    return (
      <div className="mx-auto max-w-[1440px] px-4 py-20 text-center">
        <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-[#fff0f4] text-[#ff3f6c] mb-5">
          <Heart className="h-9 w-9 stroke-[1.6]" />
        </div>
        <h1 className="text-[22px] font-extrabold text-[#282c3f]">Your Wishlist is Empty</h1>
        <p className="text-[14px] text-[#696e79] mt-1.5 max-w-sm mx-auto">
          Add items you love to your wishlist. Review them anytime and easily move them to your bag.
        </p>
        <Link
          to="/category/all"
          className="mt-6 inline-block rounded bg-[#ff3f6c] px-7 py-3 text-[13px] font-bold uppercase tracking-wider text-white hover:bg-[#e5325d]"
        >
          Continue Shopping
        </Link>
      </div>
    )
  }

  return (
    <div className="mx-auto max-w-[1440px] px-4 lg:px-8 py-8">
      <div className="mb-6 flex items-baseline gap-2 border-b border-[#eaeaec] pb-4">
        <h1 className="text-[20px] font-extrabold text-[#282c3f]">My Wishlist</h1>
        <span className="text-[14px] text-[#696e79]">{products.length} items</span>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4 lg:gap-5">
        {products.map((product) => (
          <div
            key={product.id}
            className="flex flex-col border border-[#eaeaec] bg-white rounded-sm overflow-hidden"
          >
            <div className="relative aspect-[3/4] bg-[#f5f5f6] overflow-hidden">
              <Link to={`/product/${product.id}`}>
                <img
                  src={product.images[0]}
                  alt={product.name}
                  className="h-full w-full object-cover hover:scale-105 transition-transform duration-300"
                />
              </Link>
              <button
                type="button"
                onClick={() => {
                  removeItem(product.id)
                  toast.success('Removed from wishlist')
                }}
                aria-label="Remove from wishlist"
                className="absolute right-2 top-2 flex h-7 w-7 items-center justify-center rounded-full bg-white/90 text-[#535766] hover:text-red-500 shadow-sm"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="p-3 flex flex-col flex-1 justify-between">
              <div>
                <p className="text-[13px] font-bold text-[#282c3f] truncate">{product.brand}</p>
                <p className="text-[12.5px] text-[#535766] truncate">{product.name}</p>
                <div className="mt-1.5 flex flex-wrap items-baseline gap-1.5">
                  <span className="text-[13.5px] font-bold text-[#282c3f]">
                    {formatPrice(product.price)}
                  </span>
                  {product.originalPrice > product.price && (
                    <>
                      <span className="text-[11.5px] text-[#7e818c] line-through">
                        {formatPrice(product.originalPrice)}
                      </span>
                      <span className="text-[11px] font-semibold text-[#ff905a]">
                        ({product.discount}% OFF)
                      </span>
                    </>
                  )}
                </div>
              </div>

              <button
                type="button"
                onClick={() => handleMoveToBag(product.id)}
                disabled={!product.inStock}
                className="mt-3 w-full flex items-center justify-center gap-1.5 border-t border-[#eaeaec] pt-2.5 text-[12px] font-extrabold uppercase tracking-wider text-[#ff3f6c] hover:text-[#e5325d] disabled:text-[#94969f]"
              >
                <ShoppingBag className="h-3.5 w-3.5" />
                {product.inStock ? 'Move to Bag' : 'Out of Stock'}
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
