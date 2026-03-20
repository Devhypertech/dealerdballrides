import { Box, Typography } from '@mui/material'

const tileStyles = {
  available: {
    bg: 'rgba(34, 197, 94, 0.12)',
    border: '1px solid rgba(34, 197, 94, 0.28)',
    color: 'rgba(255,255,255,0.92)',
  },
  booked: {
    bg: 'rgba(239, 68, 68, 0.14)',
    border: '1px solid rgba(239, 68, 68, 0.32)',
    color: 'rgba(255,255,255,0.92)',
  },
  blocked: {
    bg: 'rgba(115, 115, 115, 0.18)',
    border: '1px solid rgba(163, 163, 163, 0.22)',
    color: 'rgba(255,255,255,0.75)',
  },
}

export function CalendarDayTile({ day, status, dense }) {
  if (day == null) {
    return (
      <Box
        sx={{
          minHeight: dense ? 36 : 40,
          visibility: 'hidden',
          pointerEvents: 'none',
        }}
      />
    )
  }

  const st = tileStyles[status] ?? tileStyles.available

  return (
    <Box
      sx={{
        minHeight: dense ? 36 : 40,
        borderRadius: 1.5,
        bgcolor: st.bg,
        border: st.border,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        transition: 'transform 0.12s, box-shadow 0.12s',
        '&:hover': {
          boxShadow: '0 2px 8px rgba(0,0,0,0.2)',
        },
      }}
    >
      <Typography sx={{ fontSize: 13, fontWeight: 600, color: st.color, lineHeight: 1 }}>
        {day}
      </Typography>
    </Box>
  )
}
