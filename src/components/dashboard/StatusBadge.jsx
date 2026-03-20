import { Chip } from '@mui/material'

const statusStyleMap = {
  confirmed: { bg: 'rgba(34,197,94,0.16)', border: 'rgba(34,197,94,0.45)', color: '#4ade80' },
  pending: { bg: 'rgba(245,158,11,0.16)', border: 'rgba(245,158,11,0.45)', color: '#fbbf24' },
  completed: { bg: 'rgba(59,130,246,0.16)', border: 'rgba(59,130,246,0.45)', color: '#60a5fa' },
  cancelled: { bg: 'rgba(239,68,68,0.16)', border: 'rgba(239,68,68,0.45)', color: '#f87171' },
  available: { bg: 'rgba(34,197,94,0.16)', border: 'rgba(34,197,94,0.45)', color: '#4ade80' },
  rented: { bg: 'rgba(59,130,246,0.14)', border: 'rgba(59,130,246,0.45)', color: '#93c5fd' },
}

export function StatusBadge({ status }) {
  const style = statusStyleMap[status] ?? {
    bg: 'rgba(148,163,184,0.15)',
    border: 'rgba(148,163,184,0.35)',
    color: '#cbd5e1',
  }

  return (
    <Chip
      label={status}
      size="small"
      sx={{
        textTransform: 'none',
        bgcolor: style.bg,
        color: style.color,
        border: `1px solid ${style.border}`,
        height: 22,
        fontWeight: 800,
        borderRadius: 999,
        '.MuiChip-label': { px: 1.1, fontSize: 11, fontWeight: 800 },
      }}
    />
  )
}

