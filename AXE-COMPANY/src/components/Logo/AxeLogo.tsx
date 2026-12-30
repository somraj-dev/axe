import { Link } from 'react-router-dom'

interface AxeLogoProps {
  compact?: boolean
}

export function AxeLogo({ compact = false }: AxeLogoProps) {
  return (
    <Link
      to="/"
      className="flex items-center gap-2.5 shrink-0 group select-none"
      aria-label="AXE COMPANY Home"
    >
      <span className="relative flex h-9 w-9 items-center justify-center rounded-lg bg-gradient-to-br from-[#ff3f6c] via-[#ff577f] to-[#ff905a] shadow-sm transition-transform duration-200 group-hover:scale-105">
        <svg
          width="22"
          height="22"
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
        >
          <path
            d="M12 3L4.5 20H8.1L12 10.6L15.9 20H19.5L12 3Z"
            fill="white"
          />
          <path
            d="M8.8 14.8L12 12.6L15.2 14.8L12 16.8L8.8 14.8Z"
            fill="white"
            fillOpacity="0.9"
          />
        </svg>
      </span>
      {!compact && (
        <span className="flex flex-col leading-none">
          <span className="text-[17px] font-extrabold tracking-[0.12em] text-[#282c3f]">
            AXE
          </span>
          <span className="text-[9px] font-bold tracking-[0.26em] text-[#ff3f6c] mt-0.5">
            COMPANY
          </span>
        </span>
      )}
    </Link>
  )
}
