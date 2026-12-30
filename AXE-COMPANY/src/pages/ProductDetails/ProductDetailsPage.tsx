import {
  CheckCircle2,
  Heart,
  Minus,
  Plus,
  RotateCcw,
  ShieldCheck,
  ShoppingBag,
  Star,
  Truck,
} from 'lucide-react'
import { useState } from 'react'
import toast from 'react-hot-toast'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { Breadcrumb } from '../../components/Breadcrumb/Breadcrumb'
import { ProductGrid } from '../../components/ProductGrid/ProductGrid'
import { getProductById, PRODUCTS } from '../../data/products'
import { useCartStore } from '../../store/cartStore'
import { useWishlistStore } from '../../store/wishlistStore'
import type { ProductSize } from '../../types/product'
import { formatPrice, formatRatingCount } from '../../utils/format'

export function ProductDetailsPage() {
  const { id = '' } = useParams<{ id: string }>()
  const navigate = useNavigate()
  const product = getProductById(id)

  const [selectedImageIdx, setSelectedImageIdx] = useState(0)
  const [selectedSize, setSelectedSize] = useState<ProductSize | null>(null)
  const [quantity, setQuantity] = useState(1)
  const [pincode, setPincode] = useState('')
  const [pinResult, setPinResult] = useState<{ ok: boolean; msg: string } | null>(null)
  const [zoomOrigin, setZoomOrigin] = useState<{ x: number; y: number } | null>(null)

  const addItem = useCartStore((s) => s.addItem)
  const isWishlisted = useWishlistStore((s) => (product ? s.productIds.includes(product.id) : false))
  const toggleWishlist = useWishlistStore((s) => s.toggleItem)

  if (!product) {
    return (
      <div className="mx-auto max-w-[1440px] px-4 py-24 text-center">
        <h1 className="text-[24px] font-extrabold text-[#282c3f]">Product not found</h1>
        <p className="text-[14px] text-[#696e79] mt-2">
          The item you&rsquo;re looking for may have moved or is no longer available.
        </p>
        <Link
          to="/category/all"
          className="mt-6 inline-block rounded bg-[#ff3f6c] px-6 py-3 text-[13px] font-bold uppercase text-white"
        >
          Browse Catalogue
        </Link>
      </div>
    )
  }

  const activeSize = selectedSize ?? (product.sizes.length === 1 ? product.sizes[0] : null)
  const similarProducts = PRODUCTS.filter(
    (p) => p.id !== product.id && (p.category === product.category || p.navSection === product.navSection)
  ).slice(0, 5)

  function handleAddToBag() {
    if (!product) return
    if (!product.inStock) {
      toast.error('This item is currently out of stock')
      return
    }
    if (!activeSize) {
      toast.error('Please select a size first')
      return
    }
    addItem(product.id, activeSize, quantity)
    toast.success(`${product.brand} added to your bag`)
  }

  function handleWishlist() {
    if (!product) return
    const added = toggleWishlist(product.id)
    toast.success(added ? 'Saved to your wishlist' : 'Removed from wishlist')
  }

  function handlePincodeCheck(e: React.FormEvent) {
    e.preventDefault()
    if (!/^\d{6}$/.test(pincode.trim())) {
      setPinResult({ ok: false, msg: 'Please enter a valid 6-digit PIN code.' })
      return
    }
    setPinResult({
      ok: true,
      msg: `Delivery available to ${pincode.trim()} by ${new Date(Date.now() + 4 * 86400000).toLocaleDateString('en-IN', { weekday: 'short', day: 'numeric', month: 'short' })}. Free shipping eligible.`,
    })
  }

  function handleMouseMove(e: React.MouseEvent<HTMLDivElement>) {
    const rect = e.currentTarget.getBoundingClientRect()
    const x = ((e.clientX - rect.left) / rect.width) * 100
    const y = ((e.clientY - rect.top) / rect.height) * 100
    setZoomOrigin({ x, y })
  }

  return (
    <div className="mx-auto max-w-[1440px] px-4 lg:px-8 py-6">
      <Breadcrumb
        items={[
          { label: 'Home', to: '/' },
          { label: product.gender, to: `/category/${product.navSection}` },
          { label: product.category, to: `/category/${product.navSection}?category=${encodeURIComponent(product.category)}` },
          { label: product.brand },
        ]}
      />

      <div className="mt-6 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
        {/* Left: Image Gallery with Zoom */}
        <div className="lg:col-span-7 flex flex-col-reverse sm:flex-row gap-4">
          {/* Thumbnails */}
          <div className="flex sm:flex-col gap-3 overflow-x-auto sm:w-20 shrink-0">
            {product.images.map((img, idx) => (
              <button
                key={`${img}-${idx}`}
                type="button"
                onClick={() => setSelectedImageIdx(idx)}
                className={`h-20 w-16 sm:w-20 sm:h-24 shrink-0 overflow-hidden rounded-sm border-2 transition-colors ${
                  selectedImageIdx === idx
                    ? 'border-[#ff3f6c]'
                    : 'border-transparent hover:border-[#d4d5d9]'
                }`}
              >
                <img src={img} alt="" className="h-full w-full object-cover" />
              </button>
            ))}
          </div>

          {/* Main Zoomable Image */}
          <div
            className="relative flex-1 aspect-[3/4] max-h-[680px] overflow-hidden rounded-sm bg-[#f5f5f6] cursor-zoom-in border border-[#eaeaec]"
            onMouseMove={handleMouseMove}
            onMouseLeave={() => setZoomOrigin(null)}
          >
            <img
              src={product.images[selectedImageIdx] || product.images[0]}
              alt={`${product.brand} ${product.name}`}
              style={
                zoomOrigin
                  ? {
                      transformOrigin: `${zoomOrigin.x}% ${zoomOrigin.y}%`,
                      transform: 'scale(1.65)',
                    }
                  : undefined
              }
              className="h-full w-full object-cover transition-transform duration-150 ease-out"
            />
            {!product.inStock && (
              <div className="absolute inset-0 bg-white/55 flex items-center justify-center">
                <span className="rounded bg-[#282c3f] px-4 py-1.5 text-[13px] font-bold uppercase text-white">
                  Out of Stock
                </span>
              </div>
            )}
          </div>
        </div>

        {/* Right: Product Info */}
        <div className="lg:col-span-5">
          <div className="border-b border-[#eaeaec] pb-4">
            <h1 className="text-[22px] sm:text-[24px] font-extrabold text-[#282c3f]">
              {product.brand}
            </h1>
            <p className="text-[16px] sm:text-[18px] text-[#535766] mt-0.5">{product.name}</p>

            <div className="mt-3 inline-flex items-center gap-1.5 rounded-sm border border-[#eaeaec] px-2.5 py-1 text-[13px]">
              <span className="font-bold text-[#282c3f]">{product.rating.toFixed(1)}</span>
              <Star className="h-3.5 w-3.5 fill-[#14958f] text-[#14958f]" />
              <span className="text-[#d4d5d9]">|</span>
              <span className="text-[#535766]">
                {formatRatingCount(product.ratingCount)} Ratings
              </span>
            </div>
          </div>

          {/* Pricing */}
          <div className="py-4 border-b border-[#eaeaec]">
            <div className="flex flex-wrap items-baseline gap-2.5">
              <span className="text-[24px] font-extrabold text-[#282c3f]">
                {formatPrice(product.price)}
              </span>
              {product.originalPrice > product.price && (
                <>
                  <span className="text-[18px] text-[#7e818c] line-through">
                    MRP {formatPrice(product.originalPrice)}
                  </span>
                  <span className="text-[18px] font-bold text-[#ff905a]">
                    ({product.discount}% OFF)
                  </span>
                </>
              )}
            </div>
            <p className="text-[12.5px] font-bold text-[#14958f] mt-1">inclusive of all taxes</p>
          </div>

          {/* Size Selection */}
          <div className="py-5">
            <h2 className="text-[13px] font-extrabold uppercase tracking-wider text-[#282c3f] mb-3">
              Select Size
            </h2>
            <div className="flex flex-wrap gap-2.5">
              {product.sizes.map((size) => {
                const active = activeSize === size
                return (
                  <button
                    key={size}
                    type="button"
                    onClick={() => setSelectedSize(size)}
                    className={`min-w-[52px] h-11 px-3 rounded-full border text-[13.5px] font-bold transition-colors ${
                      active
                        ? 'border-[#ff3f6c] text-[#ff3f6c] bg-[#fff0f4]'
                        : 'border-[#bfc0c6] text-[#282c3f] hover:border-[#ff3f6c]'
                    }`}
                  >
                    {size}
                  </button>
                )
              })}
            </div>
          </div>

          {/* Quantity */}
          <div className="pb-5 flex items-center gap-4">
            <span className="text-[13px] font-extrabold uppercase tracking-wider text-[#282c3f]">
              Quantity
            </span>
            <div className="inline-flex items-center border border-[#d4d5d9] rounded">
              <button
                type="button"
                onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                className="p-2 text-[#282c3f] hover:bg-[#f5f5f6]"
                aria-label="Decrease quantity"
              >
                <Minus className="h-4 w-4" />
              </button>
              <span className="w-10 text-center text-[14px] font-bold">{quantity}</span>
              <button
                type="button"
                onClick={() => setQuantity((q) => Math.min(10, q + 1))}
                className="p-2 text-[#282c3f] hover:bg-[#f5f5f6]"
                aria-label="Increase quantity"
              >
                <Plus className="h-4 w-4" />
              </button>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-3 pb-6 border-b border-[#eaeaec]">
            <button
              type="button"
              onClick={handleAddToBag}
              disabled={!product.inStock}
              className="flex-1 flex items-center justify-center gap-2 rounded bg-[#ff3f6c] py-3.5 px-6 text-[14px] font-extrabold uppercase tracking-wider text-white hover:bg-[#e5325d] disabled:bg-[#bfc0c6] transition-colors"
            >
              <ShoppingBag className="h-4 w-4" />
              {product.inStock ? 'Add to Bag' : 'Out of Stock'}
            </button>
            <button
              type="button"
              onClick={handleWishlist}
              className={`sm:w-48 flex items-center justify-center gap-2 rounded border py-3.5 px-5 text-[14px] font-extrabold uppercase tracking-wider transition-colors ${
                isWishlisted
                  ? 'border-[#ff3f6c] bg-[#fff0f4] text-[#ff3f6c]'
                  : 'border-[#d4d5d9] text-[#282c3f] hover:border-[#282c3f]'
              }`}
            >
              <Heart className={`h-4 w-4 ${isWishlisted ? 'fill-[#ff3f6c]' : ''}`} />
              {isWishlisted ? 'Wishlisted' : 'Wishlist'}
            </button>
          </div>

          {/* Delivery PIN Code Checker */}
          <div className="py-5 border-b border-[#eaeaec]">
            <h2 className="flex items-center gap-2 text-[13px] font-extrabold uppercase tracking-wider text-[#282c3f] mb-3">
              <Truck className="h-4 w-4 text-[#535766]" />
              Delivery Options
            </h2>
            <form onSubmit={handlePincodeCheck} className="flex max-w-xs">
              <input
                type="text"
                inputMode="numeric"
                maxLength={6}
                value={pincode}
                onChange={(e) => setPincode(e.target.value.replace(/\D/g, ''))}
                placeholder="Enter PIN code"
                className="flex-1 rounded-l border border-[#d4d5d9] px-3 py-2 text-[13.5px] text-[#282c3f] focus:border-[#ff3f6c] focus:outline-none"
              />
              <button
                type="submit"
                className="rounded-r border border-l-0 border-[#d4d5d9] bg-white px-4 py-2 text-[13px] font-bold text-[#ff3f6c] hover:bg-[#fff0f4]"
              >
                Check
              </button>
            </form>
            {pinResult && (
              <p
                className={`mt-2 flex items-start gap-1.5 text-[12.5px] font-semibold ${
                  pinResult.ok ? 'text-[#14958f]' : 'text-red-600'
                }`}
              >
                {pinResult.ok && <CheckCircle2 className="h-4 w-4 shrink-0 mt-0.5" />}
                <span>{pinResult.msg}</span>
              </p>
            )}
            <ul className="mt-3 space-y-1.5 text-[12.5px] text-[#535766]">
              <li className="flex items-center gap-2">
                <ShieldCheck className="h-4 w-4 text-[#14958f]" /> 100% Original Products
              </li>
              <li className="flex items-center gap-2">
                <RotateCcw className="h-4 w-4 text-[#14958f]" /> Easy 14 days returns &amp; exchanges
              </li>
            </ul>
          </div>

          {/* Description & Specs */}
          <div className="py-5 space-y-4">
            <div>
              <h2 className="text-[13px] font-extrabold uppercase tracking-wider text-[#282c3f] mb-1.5">
                Product Details
              </h2>
              <p className="text-[13.5px] text-[#535766] leading-relaxed">{product.description}</p>
            </div>

            <div>
              <h2 className="text-[13px] font-extrabold uppercase tracking-wider text-[#282c3f] mb-2">
                Specifications
              </h2>
              <div className="grid grid-cols-2 gap-x-4 gap-y-2.5 border-t border-[#eaeaec] pt-3">
                {product.specifications.map((spec) => (
                  <div key={spec.label} className="border-b border-[#f5f5f6] pb-2">
                    <p className="text-[11px] text-[#7e818c]">{spec.label}</p>
                    <p className="text-[13px] font-semibold text-[#282c3f]">{spec.value}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <button
            type="button"
            onClick={() => navigate('/bag')}
            className="text-[13px] font-bold text-[#ff3f6c] hover:underline"
          >
            Go to Shopping Bag →
          </button>
        </div>
      </div>

      {/* Similar Products */}
      {similarProducts.length > 0 && (
        <section className="mt-14 pt-8 border-t border-[#eaeaec]">
          <h2 className="text-[16px] font-extrabold uppercase tracking-wider text-[#282c3f] mb-5">
            Similar Products
          </h2>
          <ProductGrid products={similarProducts} compact />
        </section>
      )}
    </div>
  )
}
