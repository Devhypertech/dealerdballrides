import { Box, Typography } from '@mui/material'

const styles = {
  completed: {
    bg: 'rgba(34, 197, 94, 0.18)',
    color: '#4ade80',
    border: '1px solid rgba(34, 197, 94, 0.35)',
    label: 'completed',
  },
  pending: {
    bg: 'rgba(245, 158, 11, 0.22)',
    color: '#fbbf24',
    border: '1px solid rgba(245, 158, 11, 0.42)',
    label: 'pending',
  },
}

export function StatusBadge({ status }) {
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
      <Typography component="span" sx={{ fontSize: 11, fontWeight: 700, lineHeight: 1.2, textTransform: 'capitalize' }}>
        {cfg.label}
      </Typography>
    </Box>
  )
}

