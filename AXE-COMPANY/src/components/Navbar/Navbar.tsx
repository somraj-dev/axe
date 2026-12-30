import { Heart, Menu, ShoppingBag, User, X } from 'lucide-react'
import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { NAV_CATEGORIES } from '../../data/categories'
import { useAuthStore } from '../../store/authStore'
import { useCartStore } from '../../store/cartStore'
import { useWishlistStore } from '../../store/wishlistStore'
import type { NavCategory } from '../../types/product'
import { CategoryMenu } from '../CategoryMenu/CategoryMenu'
import { AxeLogo } from '../Logo/AxeLogo'
import { SearchBar } from '../SearchBar/SearchBar'

export function Navbar() {
  const [hoveredCat, setHoveredCat] = useState<NavCategory | null>(null)
  const [mobileOpen, setMobileOpen] = useState(false)

  const cartCount = useCartStore((s) => s.items.reduce((sum, i) => sum + i.quantity, 0))
  const wishlistCount = useWishlistStore((s) => s.productIds.length)
  const user = useAuthStore((s) => s.user)

  return (
    <header
      className="sticky top-0 z-50 bg-white border-b border-[#eaeaec] shadow-[0_2px_10px_rgba(0,0,0,0.04)]"
      onMouseLeave={() => setHoveredCat(null)}
    >
      <div className="mx-auto flex h-[76px] max-w-[1440px] items-center justify-between gap-4 px-4 lg:px-8">
        {/* Left: Mobile toggle + Logo + Desktop Categories */}
        <div className="flex items-center gap-3 lg:gap-7 min-w-0">
          <button
            type="button"
            onClick={() => setMobileOpen(true)}
            className="lg:hidden p-1.5 -ml-1 text-[#282c3f] hover:text-[#ff3f6c]"
            aria-label="Open navigation menu"
          >
            <Menu className="h-6 w-6" />
          </button>

          <AxeLogo />

          <nav className="hidden lg:flex items-center h-[76px]" aria-label="Main categories">
            {NAV_CATEGORIES.map((cat) => (
              <div
                key={cat.id}
                onMouseEnter={() => setHoveredCat(cat)}
                className="relative h-full flex items-center"
              >
                <NavLink
                  to={cat.to}
                  className={({ isActive }) =>
                    `relative flex items-center gap-1 h-full px-3 text-[13px] font-bold tracking-[0.04em] transition-colors border-b-[3px] ${
                      isActive
                        ? 'text-[#ff3f6c] border-[#ff3f6c]'
                        : hoveredCat?.id === cat.id
                          ? 'text-[#282c3f] border-[#ff3f6c]'
                          : 'text-[#282c3f] border-transparent hover:text-[#ff3f6c]'
                    }`
                  }
                >
                  {cat.label}
                  {cat.badge && (
                    <span className="text-[9px] font-extrabold text-[#ff3f6c] -mt-3 leading-none">
                      {cat.badge}
                    </span>
                  )}
                </NavLink>
              </div>
            ))}
          </nav>
        </div>

        {/* Center: Search */}
        <div className="hidden md:flex flex-1 max-w-[460px] mx-2">
          <SearchBar />
        </div>

        {/* Right: Actions */}
        <div className="flex items-center gap-4 sm:gap-6 shrink-0">
          <Link
            to={user ? '/profile' : '/login'}
            className="flex flex-col items-center gap-0.5 text-[#282c3f] hover:text-[#ff3f6c] transition-colors"
            aria-label="Profile"
          >
            <User className="h-5 w-5 stroke-[1.75]" />
            <span className="text-[11px] font-bold hidden sm:block">
              {user ? user.fullName.split(' ')[0] : 'Profile'}
            </span>
          </Link>

          <Link
            to="/wishlist"
            className="relative flex flex-col items-center gap-0.5 text-[#282c3f] hover:text-[#ff3f6c] transition-colors"
            aria-label={`Wishlist with ${wishlistCount} items`}
          >
            <Heart className="h-5 w-5 stroke-[1.75]" />
            <span className="text-[11px] font-bold hidden sm:block">Wishlist</span>
            {wishlistCount > 0 && (
              <span className="absolute -top-1.5 -right-2 flex h-[17px] min-w-[17px] items-center justify-center rounded-full bg-[#ff3f6c] px-1 text-[10px] font-extrabold text-white leading-none">
                {wishlistCount}
              </span>
            )}
          </Link>

          <Link
            to="/bag"
            className="relative flex flex-col items-center gap-0.5 text-[#282c3f] hover:text-[#ff3f6c] transition-colors"
            aria-label={`Shopping bag with ${cartCount} items`}
          >
            <ShoppingBag className="h-5 w-5 stroke-[1.75]" />
            <span className="text-[11px] font-bold hidden sm:block">Bag</span>
            {cartCount > 0 && (
              <span className="absolute -top-1.5 -right-2 flex h-[17px] min-w-[17px] items-center justify-center rounded-full bg-[#ff3f6c] px-1 text-[10px] font-extrabold text-white leading-none">
                {cartCount}
              </span>
            )}
          </Link>
        </div>
      </div>

      {/* Mobile Search Bar */}
      <div className="md:hidden px-4 pb-3 bg-white">
        <SearchBar />
      </div>

      {/* Desktop Mega Menu */}
      {hoveredCat && (
        <div className="hidden lg:block">
          <CategoryMenu category={hoveredCat} onClose={() => setHoveredCat(null)} />
        </div>
      )}

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div
            className="fixed inset-0 bg-black/40"
            onClick={() => setMobileOpen(false)}
            aria-hidden="true"
          />
          <aside className="relative z-10 w-[82%] max-w-[320px] h-full bg-white flex flex-col shadow-2xl">
            <div className="flex items-center justify-between px-5 py-4 border-b border-[#eaeaec]">
              <AxeLogo />
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                className="p-1 text-[#535766] hover:text-[#282c3f]"
                aria-label="Close menu"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto axe-scroll py-3">
              {NAV_CATEGORIES.map((cat) => (
                <div key={cat.id} className="border-b border-[#f5f5f6] px-5 py-3">
                  <Link
                    to={cat.to}
                    onClick={() => setMobileOpen(false)}
                    className="flex items-center justify-between text-[14px] font-bold tracking-wide text-[#282c3f]"
                  >
                    <span>
                      {cat.label}{' '}
                      {cat.badge && (
                        <span className="ml-1 text-[10px] text-[#ff3f6c]">{cat.badge}</span>
                      )}
                    </span>
                  </Link>
                  <div className="mt-2 flex flex-wrap gap-2">
                    {cat.columns[0]?.links.slice(0, 3).map((link) => (
                      <Link
                        key={link.label}
                        to={link.to}
                        onClick={() => setMobileOpen(false)}
                        className="text-[12px] text-[#535766] bg-[#f5f5f6] px-2.5 py-1 rounded-full hover:bg-[#fff0f4] hover:text-[#ff3f6c]"
                      >
                        {link.label}
                      </Link>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            <div className="border-t border-[#eaeaec] p-4 flex gap-3">
              <Link
                to={user ? '/profile' : '/login'}
                onClick={() => setMobileOpen(false)}
                className="flex-1 text-center rounded bg-[#ff3f6c] py-2.5 text-[13px] font-bold text-white"
              >
                {user ? 'My Profile' : 'Sign In'}
              </Link>
              <Link
                to="/wishlist"
                onClick={() => setMobileOpen(false)}
                className="flex-1 text-center rounded border border-[#d4d5d9] py-2.5 text-[13px] font-bold text-[#282c3f]"
              >
                Wishlist ({wishlistCount})
              </Link>
            </div>
          </aside>
        </div>
      )}
    </header>
  )
}
