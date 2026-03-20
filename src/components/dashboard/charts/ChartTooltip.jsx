import { formatCurrency } from '../../../utils/formatters'

export function ChartTooltip({ active, payload, label }) {
  if (!active || !payload?.length) return null

  const value = payload[0]?.value

  return (
    <div className="rounded-lg border border-border bg-card p-3 shadow-card">
      <p className="text-xs font-medium text-muted">{label}</p>
      <p className="mt-1 text-sm font-semibold text-foreground">{formatCurrency(value)}</p>
    </div>
  )
}

