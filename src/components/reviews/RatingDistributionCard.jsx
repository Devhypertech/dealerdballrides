import { Box, Card, CardContent, Typography, Stack } from '@mui/material'
import { ratingDistributionRows } from '../../data/reviews'
import { RatingRow } from './RatingRow'

export function RatingDistributionCard() {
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
        <Typography sx={{ fontWeight: 900, fontSize: 16, color: '#fff' }}>Rating Distribution</Typography>

        <Stack spacing={1.2} sx={{ mt: 2 }}>
          {ratingDistributionRows.map((r) => (
            <RatingRow key={r.stars} stars={r.stars} count={r.count} percent={r.percent} />
          ))}
        </Stack>
      </CardContent>
    </Card>
  )
}

