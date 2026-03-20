import { Box, Grid } from '@mui/material'
import { ReviewsHeader } from '../components/reviews/ReviewsHeader'
import { ReviewStatCard } from '../components/reviews/ReviewStatCard'
import { RatingDistributionCard } from '../components/reviews/RatingDistributionCard'
import { RecentReviewsCard } from '../components/reviews/RecentReviewsCard'
import { reviewsStatCards } from '../data/reviews'

export function ReviewsPage() {
  return (
    <Box>
      <ReviewsHeader />

      <Grid container spacing={2.5} sx={{ mb: 2.5 }}>
        {reviewsStatCards.map((card) => (
          <Grid key={card.key} size={{ xs: 12, sm: 6, md: 3 }}>
            <ReviewStatCard {...card} showRatingStars={card.showRatingStars} />
          </Grid>
        ))}
      </Grid>

      <Box
        sx={{
          display: 'grid',
          gap: 2.5,
          gridTemplateColumns: { xs: '1fr', md: '1fr', lg: 'minmax(0,0.85fr) minmax(0,1.75fr)' },
        }}
      >
        <RatingDistributionCard />
        <RecentReviewsCard />
      </Box>
    </Box>
  )
}

