import { StarRounded } from '@mui/icons-material'
import { Box, Typography } from '@mui/material'

export function RatingRow({ stars, count, percent }) {
  return (
    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.2 }}>
      <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.6, width: 120 }}>
        <StarRounded sx={{ fontSize: 14, color: '#fbbf24' }} />
        <Typography sx={{ fontWeight: 800, fontSize: 12, color: 'rgba(255,255,255,0.88)' }}>{stars} star</Typography>
      </Box>

      <Box
        sx={{
          flex: 1,
          height: 10,
          borderRadius: 999,
          bgcolor: 'rgba(148,163,184,0.12)',
          border: '1px solid rgba(255,255,255,0.05)',
          overflow: 'hidden',
        }}
      >
        <Box
          sx={{
            height: '100%',
            width: `${percent}%`,
            borderRadius: 999,
            bgcolor: '#fbbf24',
          }}
        />
      </Box>

      <Typography sx={{ width: 42, textAlign: 'right', fontWeight: 900, fontSize: 12, color: '#fff' }}>
        {count}
      </Typography>
    </Box>
  )
}

