import { ArrowRight, Sparkles, Tag, Truck } from 'lucide-react'
import { Link } from 'react-router-dom'
import { ProductGrid } from '../../components/ProductGrid/ProductGrid'
import { HOME_CATEGORY_TILES } from '../../data/categories'
import { PRODUCTS } from '../../data/products'

export function HomePage() {
  const menTees = PRODUCTS.filter((p) => p.gender === 'Men' && p.category === 'T-Shirts').slice(0, 10)
  const trending = PRODUCTS.filter((p) => p.rating >= 4.5).slice(0, 10)

  return (
    <div className="bg-white">
      {/* Hero Banner */}
      <section className="mx-auto max-w-[1440px] px-4 lg:px-8 pt-5 pb-8">
        <div className="relative overflow-hidden rounded-xl bg-gradient-to-r from-[#282c3f] via-[#3c2739] to-[#ff3f6c] text-white">
          <div className="grid lg:grid-cols-12 items-center min-h-[340px] md:min-h-[410px]">
            <div className="lg:col-span-7 p-7 sm:p-10 lg:p-14 relative z-10">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-white/15 backdrop-blur-xs px-3 py-1 text-[11px] font-bold uppercase tracking-[0.14em]">
                <Sparkles className="h-3.5 w-3.5 text-[#ffd166]" />
                Season Edit 2026
              </span>
              <h1 className="mt-4 text-[32px] sm:text-[42px] lg:text-[50px] font-extrabold leading-[1.08] tracking-tight">
                Style Without <br className="hidden sm:block" />
                Compromise.
              </h1>
              <p className="mt-3 text-[15px] sm:text-[16px] text-white/85 max-w-lg leading-relaxed">
                Discover curated essentials from <strong className="text-white">AXE COMPANY</strong> —
                heavyweight tees, tailored silhouettes, street sneakers &amp; everyday beauty.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <Link
                  to="/category/men?category=T-Shirts"
                  className="inline-flex items-center gap-2 rounded bg-white px-6 py-3 text-[13px] font-extrabold uppercase tracking-wider text-[#282c3f] hover:bg-[#fff0f4] hover:text-[#ff3f6c] transition-colors"
                >
                  Shop Men&rsquo;s T-Shirts
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  to="/category/all"
                  className="inline-flex items-center gap-2 rounded border border-white/60 px-6 py-3 text-[13px] font-bold uppercase tracking-wider text-white hover:bg-white/10 transition-colors"
                >
                  Explore Catalogue
                </Link>
              </div>
            </div>

            <div className="hidden lg:grid lg:col-span-5 grid-cols-2 gap-3 p-6">
              <img
                src="https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=500&q=80"
                alt="AXE Men's Fashion"
                className="h-72 w-full object-cover rounded-lg shadow-lg translate-y-4"
              />
              <img
                src="https://images.unsplash.com/photo-1595777457583-95e059d581b8?auto=format&fit=crop&w=500&q=80"
                alt="AXE Women's Fashion"
                className="h-72 w-full object-cover rounded-lg shadow-lg -translate-y-4"
              />
            </div>
          </div>
        </div>

        {/* Promo Strip */}
        <div className="mt-4 grid grid-cols-1 sm:grid-cols-3 gap-3">
          <div className="flex items-center gap-3 rounded-lg border border-[#eaeaec] bg-[#fafbfc] px-4 py-3">
            <Tag className="h-5 w-5 text-[#ff3f6c] shrink-0" />
            <div className="text-[12.5px]">
              <p className="font-bold text-[#282c3f]">Use Code: AXE10</p>
              <p className="text-[#696e79]">Extra 10% off on your shopping bag</p>
            </div>
          </div>
          <div className="flex items-center gap-3 rounded-lg border border-[#eaeaec] bg-[#fafbfc] px-4 py-3">
            <Truck className="h-5 w-5 text-[#ff3f6c] shrink-0" />
            <div className="text-[12.5px]">
              <p className="font-bold text-[#282c3f]">Free Express Shipping</p>
              <p className="text-[#696e79]">On all orders above ₹999</p>
            </div>
          </div>
          <div className="flex items-center gap-3 rounded-lg border border-[#eaeaec] bg-[#fafbfc] px-4 py-3">
            <Sparkles className="h-5 w-5 text-[#ff3f6c] shrink-0" />
            <div className="text-[12.5px]">
              <p className="font-bold text-[#282c3f]">48 Curated Styles</p>
              <p className="text-[#696e79]">Men, Women, Kids, Beauty &amp; Home</p>
            </div>
          </div>
        </div>
      </section>

      {/* Shop by Category */}
      <section className="mx-auto max-w-[1440px] px-4 lg:px-8 py-8">
        <div className="flex items-end justify-between mb-6">
          <div>
            <h2 className="text-[20px] sm:text-[24px] font-extrabold uppercase tracking-[0.04em] text-[#282c3f]">
              Shop By Category
            </h2>
            <p className="text-[13.5px] text-[#696e79] mt-0.5">
              Curated edits across every wardrobe essential
            </p>
          </div>
          <Link
            to="/category/all"
            className="text-[13px] font-bold text-[#ff3f6c] hover:underline shrink-0"
          >
            View All →
          </Link>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-3 sm:gap-4">
          {HOME_CATEGORY_TILES.map((tile) => (
            <Link
              key={tile.label}
              to={tile.to}
              className="group flex flex-col items-center text-center"
            >
              <div className="w-full aspect-[3/4] overflow-hidden rounded-md bg-[#f5f5f6] border border-[#eaeaec]">
                <img
                  src={tile.image}
                  alt={tile.label}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                />
              </div>
              <span className="mt-2 text-[13px] font-bold text-[#282c3f] group-hover:text-[#ff3f6c] transition-colors">
                {tile.label}
              </span>
              <span className="text-[11px] font-semibold text-[#ff905a]">{tile.offer}</span>
            </Link>
          ))}
        </div>
      </section>

      {/* Featured Men -> Clothing -> T-Shirts Catalogue Preview */}
      <section className="mx-auto max-w-[1440px] px-4 lg:px-8 py-8">
        <div className="flex items-end justify-between mb-6">
          <div>
            <span className="text-[11px] font-extrabold uppercase tracking-[0.14em] text-[#ff3f6c]">
              Men &rarr; Clothing &rarr; T-Shirts
            </span>
            <h2 className="text-[20px] sm:text-[24px] font-extrabold text-[#282c3f] mt-0.5">
              Bestselling T-Shirts
            </h2>
          </div>
          <Link
            to="/category/men?category=T-Shirts"
            className="text-[13px] font-bold text-[#ff3f6c] hover:underline shrink-0"
          >
            See All with Filters →
          </Link>
        </div>

        <ProductGrid products={menTees} />
      </section>

      {/* Trending Now */}
      <section className="mx-auto max-w-[1440px] px-4 lg:px-8 py-8">
        <div className="flex items-end justify-between mb-6">
          <div>
            <h2 className="text-[20px] sm:text-[24px] font-extrabold uppercase tracking-[0.04em] text-[#282c3f]">
              Top Rated Across AXE
            </h2>
            <p className="text-[13.5px] text-[#696e79] mt-0.5">
              Most-loved picks rated 4.5★ and above
            </p>
          </div>
          <Link
            to="/category/all?sort=rating"
            className="text-[13px] font-bold text-[#ff3f6c] hover:underline shrink-0"
          >
            Explore All →
          </Link>
        </div>

        <ProductGrid products={trending} />
      </section>
    </div>
  )
}
