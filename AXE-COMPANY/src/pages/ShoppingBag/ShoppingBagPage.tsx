import { Heart, Minus, Plus, ShieldCheck, ShoppingBag, Tag, Trash2, X } from 'lucide-react'
import { useState } from 'react'
import toast from 'react-hot-toast'
import { Link, useNavigate } from 'react-router-dom'
import { getProductById } from '../../data/products'
import { useAuthStore } from '../../store/authStore'
import { useCartStore } from '../../store/cartStore'
import { useWishlistStore } from '../../store/wishlistStore'
import type { ProductSize } from '../../types/product'
import { formatPrice } from '../../utils/format'

export function ShoppingBagPage() {
  const navigate = useNavigate()
  const items = useCartStore((s) => s.items)
  const couponCode = useCartStore((s) => s.couponCode)
  const updateQuantity = useCartStore((s) => s.updateQuantity)
  const updateSize = useCartStore((s) => s.updateSize)
  const removeItem = useCartStore((s) => s.removeItem)
  const applyCoupon = useCartStore((s) => s.applyCoupon)
  const removeCoupon = useCartStore((s) => s.removeCoupon)
  const clearCart = useCartStore((s) => s.clearCart)

  const toggleWishlist = useWishlistStore((s) => s.toggleItem)
  const hasWishlist = useWishlistStore((s) => s.hasItem)

  const user = useAuthStore((s) => s.user)
  const addresses = useAuthStore((s) => s.addresses)
  const placeOrder = useAuthStore((s) => s.placeOrder)

  const [couponInput, setCouponInput] = useState('')

  const enrichedItems = items
    .map((item) => {
      const product = getProductById(item.productId)
      return product ? { ...item, product } : null
    })
    .filter((x): x is NonNullable<typeof x> => x !== null)

  const totalMrp = enrichedItems.reduce(
    (sum, i) => sum + i.product.originalPrice * i.quantity,
    0
  )
  const subtotal = enrichedItems.reduce((sum, i) => sum + i.product.price * i.quantity, 0)
  const mrpDiscount = Math.max(0, totalMrp - subtotal)
  const couponDiscount =
    couponCode === 'AXE10'
      ? Math.round(subtotal * 0.1)
      : couponCode === 'FIRST200'
        ? Math.min(200, subtotal)
        : 0
  const deliveryFee = subtotal >= 999 || subtotal === 0 ? 0 : 79
  const totalPayable = Math.max(0, subtotal - couponDiscount + deliveryFee)

  function handleApplyCoupon(e: React.FormEvent) {
    e.preventDefault()
    if (!couponInput.trim()) return
    const ok = applyCoupon(couponInput)
    if (ok) {
      toast.success(`Coupon ${couponInput.trim().toUpperCase()} applied!`)
      setCouponInput('')
    } else {
      toast.error('Invalid coupon. Try AXE10 or FIRST200')
    }
  }

  function handleMoveToWishlist(productId: string, size: ProductSize) {
    if (!hasWishlist(productId)) {
      toggleWishlist(productId)
    }
    removeItem(productId, size)
    toast.success('Moved to wishlist')
  }

  function handlePlaceOrder() {
    if (!user) {
      toast('Please sign in to place a demo order')
      navigate('/login')
      return
    }
    const defaultAddr = addresses.find((a) => a.isDefault) || addresses[0]
    const addrText = defaultAddr
      ? `${defaultAddr.street}, ${defaultAddr.city}, ${defaultAddr.state} - ${defaultAddr.pincode}`
      : 'Default Delivery Address'

    const order = placeOrder({
      totalAmount: totalPayable,
      discountAmount: mrpDiscount + couponDiscount,
      shippingAddress: addrText,
      items: enrichedItems.map((i) => ({
        productId: i.productId,
        brand: i.product.brand,
        name: i.product.name,
        image: i.product.images[0],
        size: i.size,
        quantity: i.quantity,
        price: i.product.price,
      })),
    })
    clearCart()
    toast.success(`Demo order ${order.id} placed!`)
    navigate('/profile')
  }

  if (enrichedItems.length === 0) {
    return (
      <div className="mx-auto max-w-[1440px] px-4 py-20 text-center">
        <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-[#fff0f4] text-[#ff3f6c] mb-5">
          <ShoppingBag className="h-9 w-9 stroke-[1.6]" />
        </div>
        <h1 className="text-[22px] font-extrabold text-[#282c3f]">Hey, your bag feels so light!</h1>
        <p className="text-[14px] text-[#696e79] mt-1.5">
          There is nothing in your bag. Let&rsquo;s add some items.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <Link
            to="/wishlist"
            className="rounded border border-[#ff3f6c] px-6 py-2.5 text-[13px] font-bold uppercase tracking-wider text-[#ff3f6c] hover:bg-[#fff0f4]"
          >
            Add from Wishlist
          </Link>
          <Link
            to="/category/all"
            className="rounded bg-[#ff3f6c] px-6 py-2.5 text-[13px] font-bold uppercase tracking-wider text-white hover:bg-[#e5325d]"
          >
            Continue Shopping
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="mx-auto max-w-[1200px] px-4 lg:px-8 py-8">
      <div className="mb-6 flex items-baseline justify-between border-b border-[#eaeaec] pb-4">
        <h1 className="text-[20px] font-extrabold text-[#282c3f]">
          Shopping Bag{' '}
          <span className="text-[14px] font-normal text-[#696e79]">
            ({enrichedItems.reduce((s, i) => s + i.quantity, 0)} items)
          </span>
        </h1>
        <Link to="/category/all" className="text-[13px] font-bold text-[#ff3f6c] hover:underline">
          Continue Shopping
        </Link>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Cart Items */}
        <div className="lg:col-span-8 space-y-4">
          {enrichedItems.map(({ product, size, quantity }) => (
            <div
              key={`${product.id}-${size}`}
              className="flex gap-4 rounded-md border border-[#eaeaec] bg-white p-3.5 sm:p-4"
            >
              <Link to={`/product/${product.id}`} className="w-24 sm:w-28 aspect-[3/4] shrink-0 overflow-hidden rounded-sm bg-[#f5f5f6]">
                <img
                  src={product.images[0]}
                  alt={product.name}
                  className="h-full w-full object-cover"
                />
              </Link>

              <div className="flex-1 min-w-0 flex flex-col justify-between">
                <div>
                  <div className="flex items-start justify-between gap-2">
                    <Link
                      to={`/product/${product.id}`}
                      className="text-[14.5px] font-bold text-[#282c3f] hover:text-[#ff3f6c]"
                    >
                      {product.brand}
                    </Link>
                    <button
                      type="button"
                      onClick={() => {
                        removeItem(product.id, size)
                        toast.success('Item removed from bag')
                      }}
                      className="text-[#94969f] hover:text-red-500 p-1"
                      aria-label="Remove item"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                  <p className="text-[13.5px] text-[#535766] truncate">{product.name}</p>

                  {/* Size & Quantity Controls */}
                  <div className="mt-3 flex flex-wrap items-center gap-3">
                    <label className="inline-flex items-center gap-1.5 rounded bg-[#f5f5f6] px-2.5 py-1 text-[12px] font-bold text-[#282c3f]">
                      <span>Size:</span>
                      <select
                        value={size}
                        onChange={(e) =>
                          updateSize(product.id, size, e.target.value as ProductSize)
                        }
                        className="bg-transparent font-bold focus:outline-none cursor-pointer"
                      >
                        {product.sizes.map((s) => (
                          <option key={s} value={s}>
                            {s}
                          </option>
                        ))}
                      </select>
                    </label>

                    <div className="inline-flex items-center rounded bg-[#f5f5f6]">
                      <button
                        type="button"
                        onClick={() => updateQuantity(product.id, size, quantity - 1)}
                        className="p-1.5 text-[#282c3f] hover:text-[#ff3f6c]"
                        aria-label="Decrease quantity"
                      >
                        <Minus className="h-3.5 w-3.5" />
                      </button>
                      <span className="w-7 text-center text-[12.5px] font-bold">{quantity}</span>
                      <button
                        type="button"
                        onClick={() => updateQuantity(product.id, size, quantity + 1)}
                        className="p-1.5 text-[#282c3f] hover:text-[#ff3f6c]"
                        aria-label="Increase quantity"
                      >
                        <Plus className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>
                </div>

                <div className="mt-3 flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-[#f5f5f6]">
                  <div className="flex items-baseline gap-2">
                    <span className="text-[14.5px] font-bold text-[#282c3f]">
                      {formatPrice(product.price * quantity)}
                    </span>
                    {product.originalPrice > product.price && (
                      <>
                        <span className="text-[12px] text-[#7e818c] line-through">
                          {formatPrice(product.originalPrice * quantity)}
                        </span>
                        <span className="text-[11.5px] font-semibold text-[#ff905a]">
                          ({product.discount}% OFF)
                        </span>
                      </>
                    )}
                  </div>
                  <button
                    type="button"
                    onClick={() => handleMoveToWishlist(product.id, size)}
                    className="inline-flex items-center gap-1 text-[12px] font-bold text-[#535766] hover:text-[#ff3f6c]"
                  >
                    <Heart className="h-3.5 w-3.5" />
                    Move to Wishlist
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Summary Panel */}
        <aside className="lg:col-span-4">
          <div className="sticky top-[96px] rounded-md border border-[#eaeaec] bg-white p-5 space-y-5">
            {/* Coupon */}
            <div className="border-b border-[#eaeaec] pb-4">
              <h2 className="flex items-center gap-1.5 text-[12px] font-extrabold uppercase tracking-wider text-[#282c3f] mb-2.5">
                <Tag className="h-3.5 w-3.5 text-[#ff3f6c]" />
                Apply Coupon
              </h2>
              {couponCode ? (
                <div className="flex items-center justify-between rounded bg-[#fff0f4] border border-[#ffd6e0] px-3 py-2 text-[12.5px]">
                  <span className="font-bold text-[#ff3f6c]">{couponCode} applied</span>
                  <button
                    type="button"
                    onClick={removeCoupon}
                    className="text-[#535766] hover:text-[#282c3f]"
                    aria-label="Remove coupon"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>
              ) : (
                <form onSubmit={handleApplyCoupon} className="flex gap-2">
                  <input
                    type="text"
                    value={couponInput}
                    onChange={(e) => setCouponInput(e.target.value)}
                    placeholder="Try AXE10"
                    className="flex-1 rounded border border-[#d4d5d9] px-3 py-1.5 text-[13px] uppercase focus:border-[#ff3f6c] focus:outline-none"
                  />
                  <button
                    type="submit"
                    className="rounded border border-[#ff3f6c] px-4 py-1.5 text-[12.5px] font-bold text-[#ff3f6c] hover:bg-[#fff0f4]"
                  >
                    Apply
                  </button>
                </form>
              )}
            </div>

            {/* Price Breakdown */}
            <div className="space-y-2.5 text-[13.5px]">
              <h2 className="text-[12px] font-extrabold uppercase tracking-wider text-[#282c3f] mb-3">
                Price Details ({enrichedItems.reduce((s, i) => s + i.quantity, 0)} Items)
              </h2>
              <div className="flex justify-between text-[#535766]">
                <span>Total MRP</span>
                <span>{formatPrice(totalMrp)}</span>
              </div>
              <div className="flex justify-between text-[#535766]">
                <span>Discount on MRP</span>
                <span className="text-[#14958f] font-semibold">-{formatPrice(mrpDiscount)}</span>
              </div>
              {couponDiscount > 0 && (
                <div className="flex justify-between text-[#535766]">
                  <span>Coupon Discount ({couponCode})</span>
                  <span className="text-[#14958f] font-semibold">
                    -{formatPrice(couponDiscount)}
                  </span>
                </div>
              )}
              <div className="flex justify-between text-[#535766]">
                <span>Delivery Fee</span>
                <span>
                  {deliveryFee === 0 ? (
                    <span className="text-[#14958f] font-semibold">FREE</span>
                  ) : (
                    formatPrice(deliveryFee)
                  )}
                </span>
              </div>
              <div className="flex justify-between border-t border-[#eaeaec] pt-3 text-[15px] font-extrabold text-[#282c3f]">
                <span>Total Payable</span>
                <span>{formatPrice(totalPayable)}</span>
              </div>
            </div>

            <button
              type="button"
              onClick={handlePlaceOrder}
              className="w-full rounded bg-[#ff3f6c] py-3 text-[13.5px] font-extrabold uppercase tracking-wider text-white hover:bg-[#e5325d] transition-colors"
            >
              Place Order (Demo)
            </button>

            <p className="flex items-center justify-center gap-1.5 text-[11.5px] text-[#696e79]">
              <ShieldCheck className="h-4 w-4 text-[#14958f]" />
              Simulated checkout — no real payment charged
            </p>
          </div>
        </aside>
      </div>
    </div>
  )
}
