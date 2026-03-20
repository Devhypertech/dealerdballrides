import { Box, Typography } from '@mui/material'

const styles = {
  verified: {
    bg: 'rgba(34, 197, 94, 0.18)',
    border: '1px solid rgba(34, 197, 94, 0.36)',
    color: '#4ade80',
    label: 'Verified',
  },
  pending_review: {
    bg: 'rgba(245, 158, 11, 0.20)',
    border: '1px solid rgba(245, 158, 11, 0.40)',
    color: '#fbbf24',
    label: 'Pending Review',
  },
}

export function DocumentStatusBadge({ status }) {
  const cfg = styles[status] ?? styles.pending_review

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
        fontWeight: 800,
      }}
    >
      <Typography component="span" sx={{ fontSize: 11, lineHeight: 1.2, textTransform: 'none' }}>
        {cfg.label}
      </Typography>
    </Box>
  )
}

