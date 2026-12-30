export const CURRENCY_SYMBOL = import.meta.env.VITE_CURRENCY_SYMBOL || '₹'

export function formatPrice(amount: number): string {
  return `${CURRENCY_SYMBOL}${Math.round(amount).toLocaleString('en-IN')}`
}

export function formatRatingCount(count: number): string {
  if (count >= 1000) {
    return `${(count / 1000).toFixed(1).replace(/\.0$/, '')}k`
  }
  return String(count)
}

export function cn(...classes: (string | boolean | undefined | null)[]): string {
  return classes.filter(Boolean).join(' ')
}

export const COLOR_HEX: Record<string, string> = {
  White: '#FFFFFF',
  Black: '#222222',
  Blue: '#2563EB',
  Red: '#DC2626',
  Green: '#16A34A',
  Yellow: '#EAB308',
  Grey: '#9CA3AF',
  'Multi-colour': 'conic-gradient(#ef4444, #f59e0b, #22c55e, #3b82f6, #a855f7, #ef4444)',
}
