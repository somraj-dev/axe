import { RotateCcw, ShieldCheck, Truck } from 'lucide-react'
import { Link } from 'react-router-dom'
import { AxeLogo } from '../Logo/AxeLogo'

const CURRENT_YEAR = new Date().getFullYear()

export function Footer() {
  return (
    <footer className="bg-[#fafbfc] border-t border-[#eaeaec] mt-16">
      <div className="mx-auto max-w-[1440px] px-4 lg:px-8 py-12">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 pb-10 border-b border-[#eaeaec]">
          <div>
            <h3 className="text-[12px] font-extrabold uppercase tracking-[0.06em] text-[#282c3f] mb-4">
              Online Shopping
            </h3>
            <ul className="space-y-2 text-[13.5px] text-[#696e79]">
              <li><Link to="/category/men" className="hover:text-[#ff3f6c]">Men</Link></li>
              <li><Link to="/category/women" className="hover:text-[#ff3f6c]">Women</Link></li>
              <li><Link to="/category/kids" className="hover:text-[#ff3f6c]">Kids</Link></li>
              <li><Link to="/category/home" className="hover:text-[#ff3f6c]">Home &amp; Living</Link></li>
              <li><Link to="/category/beauty" className="hover:text-[#ff3f6c]">Beauty</Link></li>
              <li><Link to="/category/genz" className="hover:text-[#ff3f6c]">GenZ Drops</Link></li>
              <li><Link to="/category/studio" className="hover:text-[#ff3f6c]">AXE Studio</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="text-[12px] font-extrabold uppercase tracking-[0.06em] text-[#282c3f] mb-4">
              Customer Policies
            </h3>
            <ul className="space-y-2 text-[13.5px] text-[#696e79]">
              <li><Link to="/profile" className="hover:text-[#ff3f6c]">My Account</Link></li>
              <li><Link to="/bag" className="hover:text-[#ff3f6c]">Shopping Bag</Link></li>
              <li><Link to="/wishlist" className="hover:text-[#ff3f6c]">Wishlist</Link></li>
              <li><Link to="/profile" className="hover:text-[#ff3f6c]">Track Orders</Link></li>
              <li><span className="cursor-default">14-Day Easy Returns</span></li>
              <li><span className="cursor-default">Terms &amp; Privacy</span></li>
            </ul>
          </div>

          <div>
            <h3 className="text-[12px] font-extrabold uppercase tracking-[0.06em] text-[#282c3f] mb-4">
              AXE Promise
            </h3>
            <ul className="space-y-3.5 text-[13px] text-[#535766]">
              <li className="flex items-start gap-2.5">
                <ShieldCheck className="h-5 w-5 text-[#ff3f6c] shrink-0 mt-0.5" />
                <span><strong className="text-[#282c3f]">100% ORIGINAL</strong> guarantee across all AXE curated brands.</span>
              </li>
              <li className="flex items-start gap-2.5">
                <RotateCcw className="h-5 w-5 text-[#ff3f6c] shrink-0 mt-0.5" />
                <span><strong className="text-[#282c3f]">Easy 14-day returns</strong> &amp; instant size exchanges.</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Truck className="h-5 w-5 text-[#ff3f6c] shrink-0 mt-0.5" />
                <span><strong className="text-[#282c3f]">Free delivery</strong> on orders above ₹999.</span>
              </li>
            </ul>
          </div>

          <div className="col-span-2 md:col-span-1">
            <AxeLogo />
            <p className="text-[13px] text-[#696e79] mt-4 leading-relaxed">
              Modern fashion &amp; lifestyle essentials crafted for everyday confidence. Original
              AXE COMPANY storefront built with React, TypeScript &amp; Tailwind CSS.
            </p>
            <div className="mt-4 inline-flex items-center gap-2 rounded-full bg-[#fff0f4] px-3 py-1 text-[11px] font-bold text-[#ff3f6c]">
              Demo Storefront • Frontend Only
            </div>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-2 text-[12.5px] text-[#696e79]">
          <p>© {CURRENT_YEAR} AXE COMPANY. All rights reserved.</p>
          <p>Original brand design • Ready for future backend integration.</p>
        </div>
      </div>
    </footer>
  )
}
