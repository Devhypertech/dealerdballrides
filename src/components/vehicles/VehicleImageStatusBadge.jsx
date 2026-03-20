import { Box } from '@mui/material'

const styles = {
  available: {
    bg: 'rgba(34, 197, 94, 0.95)',
    color: '#052e16',
  },
  rented: {
    bg: 'rgba(59, 130, 246, 0.95)',
    color: '#eff6ff',
  },
  maintenance: {
    bg: 'rgba(245, 158, 11, 0.95)',
    color: '#422006',
  },
}

export function VehicleImageStatusBadge({ status }) {
  const s = styles[status] ?? styles.available
  const label =
    status === 'maintenance' ? 'Maintenance' : status === 'rented' ? 'Rented' : 'Available'

  return (
    <Box
      sx={{
        position: 'absolute',
        top: 10,
        right: 10,
        px: 1,
        py: 0.35,
        borderRadius: 10,
        fontSize: 11,
        fontWeight: 700,
        textTransform: 'capitalize',
        letterSpacing: 0.2,
        bgcolor: s.bg,
        color: s.color,
        boxShadow: '0 2px 8px rgba(0,0,0,0.35)',
        zIndex: 1,
      }}
    >
      {label}
    </Box>
  )
}
