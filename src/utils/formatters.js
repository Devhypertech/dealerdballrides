export function formatCurrency(amount, currency = 'USD') {
  const value = typeof amount === 'number' ? amount : Number(amount)
  if (Number.isNaN(value)) return '$0'
  return new Intl.NumberFormat(undefined, {
    style: 'currency',
    currency,
    maximumFractionDigits: 0,
  }).format(value)
}

export function formatNumber(amount) {
  const value = typeof amount === 'number' ? amount : Number(amount)
  if (Number.isNaN(value)) return '0'
  return new Intl.NumberFormat(undefined, { maximumFractionDigits: 0 }).format(value)
}

export function formatPercent(decimal) {
  const value = typeof decimal === 'number' ? decimal : Number(decimal)
  if (Number.isNaN(value)) return '0%'
  return `${Math.round(value * 100)}%`
}

