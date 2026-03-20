import { Box, Card, CardContent, Stack, Typography } from '@mui/material'
import { recentReviews } from '../../data/reviews'
import { ReviewListItem } from './ReviewListItem'

export function RecentReviewsCard() {
  return (
    <Card
      elevation={0}
      sx={{
        bgcolor: '#282828',
        backgroundColor: '#282828',
        border: '1px solid rgba(255,255,255,0.08)',
        borderRadius: 2,
        boxShadow: '0 8px 24px rgba(0,0,0,0.15)',
      }}
    >
      <CardContent sx={{ p: 2.5 }}>
        <Typography sx={{ fontWeight: 900, fontSize: 16, color: '#fff' }}>Recent Reviews</Typography>
        <Typography variant="body2" color="text.secondary" sx={{ mt: 0.5 }}>
          Latest feedback from renters
        </Typography>

        <Stack spacing={1.5} sx={{ mt: 2 }}>
          {recentReviews.map((r, idx) => (
            <ReviewListItem key={r.id} review={r} />
          ))}
        </Stack>
      </CardContent>
    </Card>
  )
}

