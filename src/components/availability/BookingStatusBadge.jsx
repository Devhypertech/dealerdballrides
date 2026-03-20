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
      <Typography component="span" sx={{ fontSize: 10, fontWeight: 700, lineHeight: 1.2, letterSpacing: 0.02 }}>
        {cfg.label}
      </Typography>
    </Box>
  )
}
