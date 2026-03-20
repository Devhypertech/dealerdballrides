import { Box, Typography } from '@mui/material'

const styles = {
  confirmed: {
    label: 'Confirmed',
    bg: 'rgba(34, 197, 94, 0.18)',
    color: '#4ade80',
    border: '1px solid rgba(34, 197, 94, 0.35)',
  },
  pending: {
    label: 'Pending',
    bg: 'rgba(245, 158, 11, 0.2)',
    color: '#fbbf24',
    border: '1px solid rgba(245, 158, 11, 0.4)',
  },
  completed: {
    label: 'Completed',
    bg: 'rgba(59, 130, 246, 0.2)',
    color: '#60a5fa',
    border: '1px solid rgba(59, 130, 246, 0.4)',
  },
  cancelled: {
    label: 'Cancelled',
    bg: 'rgba(239, 68, 68, 0.18)',
    color: '#f87171',
    border: '1px solid rgba(239, 68, 68, 0.35)',
  },
}

export function BookingStatusBadge({ status }) {
  const cfg = styles[status] ?? styles.pending
  return (
    <Box
      component="span"
      sx={{
        display: 'inline-flex',
        alignItems: 'center',
        px: 1,
        py: 0.35,
        borderRadius: 999,
        bgcolor: cfg.bg,
        color: cfg.color,
        border: cfg.border,
      }}
    >
      <Typography component="span" sx={{ fontSize: 11, fontWeight: 600, lineHeight: 1.2, textTransform: 'capitalize' }}>
        {cfg.label}
      </Typography>
    </Box>
  )
}
