import { StarRounded } from '@mui/icons-material'
import { Box } from '@mui/material'

export function StarRatingDisplay({ rating, size = 16, emptyOpacity = 0.18 }) {
  const safeRating = Math.max(0, Math.min(5, Number(rating) || 0))

  return (
    <Box sx={{ display: 'inline-flex', gap: 0.25, alignItems: 'center' }}>
      {[1, 2, 3, 4, 5].map((n) => {
        const filled = n <= safeRating
        return (
          <StarRounded
            key={n}
            sx={{
              fontSize: size,
              color: filled ? '#fbbf24' : `rgba(251,191,36,${emptyOpacity})`,
              opacity: filled ? 1 : 1,
            }}
          />
        )
      })}
    </Box>
  )
}

