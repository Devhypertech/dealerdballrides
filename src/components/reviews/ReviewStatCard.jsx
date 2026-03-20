import {
  CalendarMonthRounded,
  RateReviewRounded,
  StarRounded,
} from '@mui/icons-material'
import { Box, Card, Stack, Typography } from '@mui/material'
import { StarRatingDisplay } from './StarRatingDisplay'

const iconMap = {
  Average: StarRounded,
  Total: RateReviewRounded,
  Five: StarRounded,
  Month: CalendarMonthRounded,
}

export function ReviewStatCard({ title, value, subtext, icon, tint, tintBorder, iconColor, showRatingStars }) {
  const Icon = iconMap[icon] ?? RateReviewRounded

  return (
    <Card
      elevation={0}
      sx={{
        height: '100%',
        bgcolor: '#282828',
        backgroundColor: '#282828',
        border: '1px solid rgba(255,255,255,0.08)',
        borderRadius: 2,
        px: 2,
        py: 1.75,
        boxShadow: 'none',
      }}
    >
      <Stack direction="row" justifyContent="space-between" alignItems="flex-start" spacing={1}>
        <Box>
          <Typography variant="caption" color="text.secondary" sx={{ display: 'block', fontWeight: 600, fontSize: 12 }}>
            {title}
          </Typography>
          <Typography sx={{ mt: 1, fontSize: 28, lineHeight: 1.05, fontWeight: 850, color: '#fff' }}>{value}</Typography>
          {showRatingStars ? (
            <Box sx={{ mt: 0.85 }}>
              <StarRatingDisplay rating={4} size={15} emptyOpacity={0.14} />
            </Box>
          ) : null}
          {subtext ? (
            <Typography variant="body2" sx={{ mt: showRatingStars ? 1 : 0.8, color: 'rgba(148,163,184,0.9)', fontSize: 12, fontWeight: 600 }}>
              {subtext}
            </Typography>
          ) : null}
        </Box>

        <Box
          sx={{
            p: 1.1,
            borderRadius: 2,
            bgcolor: tint ?? 'rgba(59,130,246,0.16)',
            border: `1px solid ${tintBorder ?? 'rgba(59,130,246,0.35)'}`,
            color: iconColor ?? '#60a5fa',
            flex: '0 0 auto',
          }}
        >
          <Icon sx={{ fontSize: 22 }} />
        </Box>
      </Stack>
    </Card>
  )
}

