import { DEFAULT_MAX_PRICE, DEFAULT_MIN_PRICE } from '../../utils/filterProducts'
import { formatPrice } from '../../utils/format'

interface PriceSliderProps {
  minPrice: number
  maxPrice: number
  onChange: (min: number, max: number) => void
}

export function PriceSlider({ minPrice, maxPrice, onChange }: PriceSliderProps) {
  const range = DEFAULT_MAX_PRICE - DEFAULT_MIN_PRICE
  const leftPct = ((minPrice - DEFAULT_MIN_PRICE) / range) * 100
  const rightPct = 100 - ((maxPrice - DEFAULT_MIN_PRICE) / range) * 100

  function handleMinSlider(val: number) {
    onChange(Math.min(val, maxPrice - 200), maxPrice)
  }

  function handleMaxSlider(val: number) {
    onChange(minPrice, Math.max(val, minPrice + 200))
  }

  return (
    <div className="space-y-3 pt-1">
      <div className="relative h-5 flex items-center">
        <div className="w-full h-1.5 bg-[#eaeaec] rounded-full" />
        <div
          className="absolute h-1.5 bg-[#ff3f6c] rounded-full"
          style={{ left: `${leftPct}%`, right: `${rightPct}%` }}
        />
        <input
          type="range"
          min={DEFAULT_MIN_PRICE}
          max={DEFAULT_MAX_PRICE}
          step={100}
          value={minPrice}
          onChange={(e) => handleMinSlider(Number(e.target.value))}
          aria-label="Minimum price"
          className="axe-range-thumb absolute inset-0 w-full appearance-none bg-transparent pointer-events-none"
        />
        <input
          type="range"
          min={DEFAULT_MIN_PRICE}
          max={DEFAULT_MAX_PRICE}
          step={100}
          value={maxPrice}
          onChange={(e) => handleMaxSlider(Number(e.target.value))}
          aria-label="Maximum price"
          className="axe-range-thumb absolute inset-0 w-full appearance-none bg-transparent pointer-events-none"
        />
      </div>

      <div className="flex items-center justify-between text-[12px] font-bold text-[#282c3f]">
        <span>{formatPrice(minPrice)}</span>
        <span className="text-[#94969f] font-normal">to</span>
        <span>{formatPrice(maxPrice)}</span>
      </div>

      <div className="grid grid-cols-2 gap-2">
        <label className="text-[11px] text-[#696e79]">
          Min
          <input
            type="number"
            min={DEFAULT_MIN_PRICE}
            max={maxPrice - 100}
            value={minPrice}
            onChange={(e) => {
              const v = Math.max(DEFAULT_MIN_PRICE, Number(e.target.value) || 0)
              onChange(Math.min(v, maxPrice - 100), maxPrice)
            }}
            className="mt-0.5 w-full rounded border border-[#d4d5d9] px-2 py-1 text-[12px] text-[#282c3f] focus:border-[#ff3f6c] focus:outline-none"
          />
        </label>
        <label className="text-[11px] text-[#696e79]">
          Max
          <input
            type="number"
            min={minPrice + 100}
            max={DEFAULT_MAX_PRICE}
            value={maxPrice}
            onChange={(e) => {
              const v = Math.min(DEFAULT_MAX_PRICE, Number(e.target.value) || DEFAULT_MAX_PRICE)
              onChange(minPrice, Math.max(v, minPrice + 100))
            }}
            className="mt-0.5 w-full rounded border border-[#d4d5d9] px-2 py-1 text-[12px] text-[#282c3f] focus:border-[#ff3f6c] focus:outline-none"
          />
        </label>
      </div>
    </div>
  )
}
