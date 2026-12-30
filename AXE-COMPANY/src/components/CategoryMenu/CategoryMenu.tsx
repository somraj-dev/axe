import { Link } from 'react-router-dom'
import type { NavCategory } from '../../types/product'

interface CategoryMenuProps {
  category: NavCategory
  onClose: () => void
}

export function CategoryMenu({ category, onClose }: CategoryMenuProps) {
  return (
    <div
      className="fixed left-1/2 -translate-x-1/2 top-[76px] z-40 w-full max-w-[920px] px-4"
      onMouseLeave={onClose}
    >
      <div className="bg-white border border-[#eaeaec] shadow-[0_14px_34px_rgba(40,44,63,0.12)] rounded-b-lg px-8 py-6 grid grid-cols-2 md:grid-cols-3 gap-8">
        {category.columns.map((col) => (
          <div key={col.heading}>
            <h4 className="text-[12px] font-extrabold uppercase tracking-[0.06em] text-[#ff3f6c] mb-3">
              {col.heading}
            </h4>
            <ul className="space-y-1.5">
              {col.links.map((link) => (
                <li key={link.label}>
                  <Link
                    to={link.to}
                    onClick={onClose}
                    className="block text-[13.5px] text-[#535766] hover:text-[#282c3f] hover:font-semibold transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
        <div className="hidden md:flex flex-col justify-between rounded-lg bg-[#fff0f4] p-5 border border-[#ffd6e0]">
          <div>
            <span className="inline-block text-[10px] font-bold tracking-[0.14em] uppercase text-[#ff3f6c] mb-1.5">
              AXE Curated
            </span>
            <p className="text-[15px] font-bold text-[#282c3f] leading-snug">
              Explore the latest {category.label.toLowerCase()} edit
            </p>
            <p className="text-[12px] text-[#535766] mt-1.5">
              Up to 60% off on seasonal essentials &amp; bestselling silhouettes.
            </p>
          </div>
          <Link
            to={category.to}
            onClick={onClose}
            className="mt-4 inline-flex items-center justify-center rounded bg-[#ff3f6c] px-4 py-2 text-[12px] font-bold uppercase tracking-wide text-white hover:bg-[#e5325d] transition-colors"
          >
            Shop {category.label}
          </Link>
        </div>
      </div>
    </div>
  )
}
