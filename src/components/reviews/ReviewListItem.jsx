import { Box, Typography } from '@mui/material'
import { StarRatingDisplay } from './StarRatingDisplay'

export function ReviewListItem({ review }) {
  return (
    <Box
      sx={{
        borderRadius: 2,
        border: '1px solid rgba(255,255,255,0.06)',
        bgcolor: 'rgba(0,0,0,0.18)',
        px: 2,
        py: 1.5,
      }}
    >
      <Box sx={{ display: 'flex', alignItems: 'flex-start', gap: 2 }}>
        <Box
          sx={{
            width: 42,
            height: 42,
            borderRadius: 999,
            bgcolor: 'rgba(59,130,246,0.22)',
            border: '1px solid rgba(59,130,246,0.35)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            flex: '0 0 auto',
          }}
        >
          <Typography sx={{ fontSize: 13, fontWeight: 900, color: '#fff' }}>{review.initials}</Typography>
        </Box>

        <Box sx={{ flex: 1, minWidth: 0 }}>
          <Typography sx={{ fontWeight: 900, fontSize: 14, color: '#fff' }}>{review.reviewer}</Typography>
          <Typography sx={{ mt: 0.4, fontSize: 12, color: 'rgba(226,232,240,0.65)', fontWeight: 600 }}>
            {review.vehicle}
          </Typography>
          <Typography sx={{ mt: 0.7, fontSize: 12.5, color: 'rgba(226,232,240,0.78)', lineHeight: 1.35 }}>
            {review.text}
          </Typography>
        </Box>

        <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: 0.5, minWidth: 110 }}>
          <StarRatingDisplay rating={review.rating} size={14} emptyOpacity={0.14} />
          <Typography sx={{ fontSize: 11, fontWeight: 700, color: 'rgba(148,163,184,0.75)', lineHeight: 1.1 }}>
            {review.date}
          </Typography>
        </Box>
      </Box>
    </Box>
  )
}

