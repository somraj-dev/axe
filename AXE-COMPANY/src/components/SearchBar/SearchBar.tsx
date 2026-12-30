import { Search, X } from 'lucide-react'
import { useEffect, useMemo, useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { PRODUCTS } from '../../data/products'
import { useDebounce } from '../../hooks/useDebounce'
import { formatPrice } from '../../utils/format'

interface SearchBarProps {
  className?: string
  onNavigate?: () => void
}

export function SearchBar({ className = '', onNavigate }: SearchBarProps) {
  const [query, setQuery] = useState('')
  const [isOpen, setIsOpen] = useState(false)
  const debouncedQuery = useDebounce(query, 180)
  const containerRef = useRef<HTMLDivElement>(null)
  const navigate = useNavigate()

  const suggestions = useMemo(() => {
    const q = debouncedQuery.trim().toLowerCase()
    if (!q) return []
    return PRODUCTS.filter((p) => {
      const text = `${p.brand} ${p.name} ${p.category} ${p.gender} ${p.productType}`.toLowerCase()
      return text.includes(q)
    }).slice(0, 6)
  }, [debouncedQuery])

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setIsOpen(false)
      }
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    const trimmed = query.trim()
    setIsOpen(false)
    onNavigate?.()
    if (trimmed) {
      navigate(`/category/all?q=${encodeURIComponent(trimmed)}`)
    } else {
      navigate('/category/all')
    }
  }

  return (
    <div ref={containerRef} className={`relative w-full ${className}`}>
      <form
        onSubmit={handleSubmit}
        className="flex items-center bg-[#f5f5f6] border border-transparent focus-within:bg-white focus-within:border-[#d4d5d9] rounded-md px-3.5 h-10 transition-colors"
      >
        <Search className="h-4 w-4 text-[#696e79] shrink-0 mr-2.5" />
        <input
          type="text"
          value={query}
          onChange={(e) => {
            setQuery(e.target.value)
            setIsOpen(true)
          }}
          onFocus={() => setIsOpen(true)}
          placeholder="Search for products, brands and more"
          aria-label="Search for products, brands and more"
          className="w-full bg-transparent text-[13.5px] text-[#282c3f] placeholder:text-[#696e79] focus:outline-none"
        />
        {query && (
          <button
            type="button"
            onClick={() => {
              setQuery('')
              setIsOpen(false)
            }}
            className="text-[#94969f] hover:text-[#282c3f] ml-1.5"
            aria-label="Clear search"
          >
            <X className="h-4 w-4" />
          </button>
        )}
      </form>

      {isOpen && debouncedQuery.trim().length > 0 && (
        <div className="absolute left-0 right-0 top-[calc(100%+6px)] z-50 rounded-md bg-white border border-[#eaeaec] shadow-xl overflow-hidden">
          {suggestions.length > 0 ? (
            <>
              <div className="divide-y divide-[#f2f2f4]">
                {suggestions.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => {
                      setIsOpen(false)
                      setQuery('')
                      onNavigate?.()
                      navigate(`/product/${item.id}`)
                    }}
                    className="flex w-full items-center gap-3 px-3.5 py-2.5 text-left hover:bg-[#f9f9fb] transition-colors"
                  >
                    <img
                      src={item.images[0]}
                      alt={item.name}
                      className="h-11 w-9 object-cover rounded bg-[#f5f5f6] shrink-0"
                    />
                    <div className="min-w-0 flex-1">
                      <p className="text-[12px] font-bold text-[#282c3f] truncate">{item.brand}</p>
                      <p className="text-[12px] text-[#535766] truncate">{item.name}</p>
                    </div>
                    <span className="text-[12px] font-bold text-[#282c3f] shrink-0">
                      {formatPrice(item.price)}
                    </span>
                  </button>
                ))}
              </div>
              <button
                type="button"
                onClick={handleSubmit}
                className="w-full px-3.5 py-2.5 text-center text-[12.5px] font-bold text-[#ff3f6c] bg-[#fff8fa] hover:bg-[#fff0f4] border-t border-[#f2f2f4] transition-colors"
              >
                View all results for &ldquo;{debouncedQuery.trim()}&rdquo;
              </button>
            </>
          ) : (
            <div className="px-4 py-5 text-center">
              <p className="text-[13px] font-semibold text-[#282c3f]">No matching products found</p>
              <p className="text-[12px] text-[#94969f] mt-0.5">
                Try searching for T-Shirts, Dresses, Sneakers, or AXE
              </p>
            </div>
          )}
        </div>
      )}
    </div>
  )
}
